import { NextRequest, NextResponse } from "next/server";
import { Payment } from "mercadopago";
import { mpClient } from "@/lib/mercadopago";
import { sql } from "@/lib/db";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const paymentId = body?.data?.id ?? request.nextUrl.searchParams.get("data.id") ?? request.nextUrl.searchParams.get("id");
  const type = body?.type ?? request.nextUrl.searchParams.get("type") ?? request.nextUrl.searchParams.get("topic");

  if (type !== "payment" || !paymentId) {
    return NextResponse.json({ received: true });
  }

  try {
    const payment = await new Payment(mpClient).get({ id: paymentId });
    const orderId = payment.external_reference;

    if (orderId) {
      await sql`
        UPDATE orders
        SET status = ${payment.status ?? "pending"},
            payment_id = ${String(payment.id)},
            payment_method = ${payment.payment_type_id ?? null},
            updated_at = now()
        WHERE id = ${orderId}
      `;
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Erro ao processar webhook Mercado Pago", error);
    return NextResponse.json({ received: true });
  }
}
