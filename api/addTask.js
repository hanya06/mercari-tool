import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
)

export default async function handler(req, res) {
  const { user, link, jp, price, type } = req.body;

  await supabase.from("tasks").insert([
    { user, link, jp, price, type, status: "待发送" }
  ]);

  res.json({ success: true });
}