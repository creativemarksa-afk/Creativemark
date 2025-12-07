import { supabase } from '../../../lib/supabase';

export async function GET() {
  const { data, error } = await supabase
    .from('reviews')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  return new Response(JSON.stringify({ data }), { status: 200 });
}

export async function POST(req) {
  try {
    const { name, email, rating, review, designation } = await req.json();

    if (!name || !rating || !review)
      return new Response(JSON.stringify({ error: 'Name, rating, and review are required.' }), { status: 400 });

    const { data, error } = await supabase
      .from('reviews')
      .insert([{ name, email, rating, review, designation }])
      .select();

    if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500 });

    return new Response(JSON.stringify({ data }), { status: 201 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
