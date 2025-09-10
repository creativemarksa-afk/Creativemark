import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function GET(req, { params }) {
  try {
    const { id } = params;

 // Fetch blog by ID
const { data, error } = await supabase
  .from("blogs")
  .select("*")
  .eq("id", id)
  .single();

  console.log("Database response:", data, error);
if (error) throw error;

// data.image already has public URL
return new Response(JSON.stringify({ data }), { status: 200 });

  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
