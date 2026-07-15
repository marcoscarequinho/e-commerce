import { neon } from "@neondatabase/serverless";

export const sql = neon(process.env.DATABASE_URL!);

export type OrderStatus = "pending" | "approved" | "rejected" | "in_process";

export type Order = {
  id: string;
  items: { id: string; title: string; quantity: number; unit_price: number }[];
  subtotal: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  payment_id: string | null;
  payment_method: string | null;
  created_at: string;
  updated_at: string;
};
