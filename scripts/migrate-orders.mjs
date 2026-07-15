import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);

await sql`
  CREATE TABLE IF NOT EXISTS orders (
    id text PRIMARY KEY,
    items jsonb NOT NULL,
    subtotal numeric(10, 2) NOT NULL,
    shipping numeric(10, 2) NOT NULL,
    total numeric(10, 2) NOT NULL,
    status text NOT NULL DEFAULT 'pending',
    payment_id text,
    payment_method text,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
  )
`;

console.log("Tabela 'orders' pronta.");
