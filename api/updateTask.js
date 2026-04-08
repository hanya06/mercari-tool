import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
)

export default async function handler(req, res) {
  const { id } = req.body;

  await supabase
    .from("tasks")
    .update({ status: "已发送" })
    .eq("id", id);

  res.json({ success: true });
}