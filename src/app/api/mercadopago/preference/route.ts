import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { Preference } from "mercadopago";
import { mpClient } from "@/lib/mercadopago";
import { sql } from "@/lib/db";

type CheckoutItem = {
  id: string;
  title: string;
  quantity: number;
  unit_price: number;
};

export async function POST(request: NextRequest) {
  const body = await request.json();
  const items = body.items as CheckoutItem[] | undefined;

  if (!items?.length) {
    return NextResponse.json({ error: "Carrinho vazio" }, { status: 400 });
  }

  const subtotal = items.reduce((sum, item) => sum + item.unit_price * item.quantity, 0);
  const shipping = subtotal > 299 ? 0 : 24.9;
  const total = subtotal + shipping;
  const orderId = randomUUID();
  const origin = request.nextUrl.origin;

  try {
    const preference = new Preference(mpClient);
    const result = await preference.create({
      body: {
        items: items.map((item) => ({
          id: item.id,
          title: item.title,
          quantity: item.quantity,
          unit_price: item.unit_price,
          currency_id: "BRL",
        })),
        shipments: {
          cost: shipping,
          mode: "not_specified",
        },
        external_reference: orderId,
        back_urls: {
          success: `${origin}/checkout/sucesso`,
          failure: `${origin}/checkout/falha`,
          pending: `${origin}/checkout/pendente`,
        },
        notification_url: `${origin}/api/mercadopago/webhook`,
      },
    });

    await sql`
      INSERT INTO orders (id, items, subtotal, shipping, total, status)
      VALUES (${orderId}, ${JSON.stringify(items)}, ${subtotal}, ${shipping}, ${total}, 'pending')
    `;

    return NextResponse.json({ orderId, initPoint: result.init_point });
  } catch (error) {
    console.error("Erro ao criar preferência Mercado Pago", error);
    return NextResponse.json({ error: "Falha ao iniciar pagamento" }, { status: 500 });
  }
}
