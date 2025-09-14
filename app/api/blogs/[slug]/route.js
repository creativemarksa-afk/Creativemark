import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function GET(req, { params }) {
  try {
    const { slug } = params; // <-- dynamic route like /blog/[slug]

    // Fetch blog by slug instead of ID
    const { data, error } = await supabase
      .from("blogs")
      .select("*")
      .eq("slug", slug) // use slug here
      .single();

    if (error) throw error;

    return new Response(JSON.stringify({ data }), { status: 200 });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message }),
      { status: 500 }
    );
  }
}
