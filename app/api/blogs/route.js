import { createClient } from "@supabase/supabase-js";
import { generateSlug } from "../../../lib/slugify";


const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// ================= POST (Add Blog) =================
export async function POST(req) {
  try {
    const formData = await req.formData();

    // Basic fields
    const engTitle = formData.get("engTitle");
    const arabicTitle = formData.get("arabicTitle");
    const engDesc = formData.get("engDesc");
    const arabicDesc = formData.get("arabicDesc");
    const engCat = formData.get("engCat");
    const arbCat = formData.get("arbCat");

    // ✅ Get multiple image files
    const files = formData.getAll("images"); // note: frontend must send "images" array
    const imageUrls = [];

    for (const file of files) {
      if (file) {
        const fileExt = file.name.split(".").pop();
        const fileName = `${Date.now()}-${Math.random()}.${fileExt}`;
        const buffer = Buffer.from(await file.arrayBuffer());

        const { error: uploadError } = await supabase.storage
          .from("CreativeMark")
          .upload(fileName, buffer, { contentType: file.type });

        if (uploadError) throw uploadError;

        const { data: urlData, error: urlError } = supabase.storage
          .from("CreativeMark")
          .getPublicUrl(fileName);

        if (urlError) throw urlError;
        imageUrls.push(urlData.publicUrl);
      }
    }

    // ✅ Structured content sections as JSON
    const contentJson = formData.get("content");
    let content = [];
    if (contentJson) {
      try {
        content = JSON.parse(contentJson);
      } catch (err) {
        throw new Error("Invalid JSON format for content");
      }
    }

    // ✅ Get existing slugs
    const { data: blogs } = await supabase.from("blogs").select("slug");
    const existingSlugs = blogs.map((b) => b.slug);

    // ✅ Generate unique slug
    const slug = generateSlug(engTitle, existingSlugs);

    // ✅ Insert into Supabase
    const { data, error } = await supabase
      .from("blogs")
      .insert([
        {
          eng_title: engTitle,
          arb_title: arabicTitle,
          eng_description: engDesc,
          arb_description: arabicDesc,
          category_eng: engCat,
          category_arb: arbCat,
          images: imageUrls, // store multiple images as JSONB array
          slug,
          content, // structured content JSON
        },
      ])
      .select();

    if (error) throw error;

    return new Response(JSON.stringify({ data }), { status: 200 });
  } catch (err) {
    console.error("Error in POST /api/blogs:", err);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}




// ================= GET (Fetch Blogs) =================
export async function GET() {
  try {
    const { data, error } = await supabase
      .from("blogs")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    return new Response(JSON.stringify({ data }), { status: 200 });
  } catch (err) {
    console.error("Error in GET /api/blogs:", err);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}

// ================= PATCH (Edit Blog) =================
export async function PATCH(req) {
  try {
    const formData = await req.formData();

    const id = formData.get("id"); // blog id
    const engTitle = formData.get("engTitle");
    const arabicTitle = formData.get("arabicTitle");
    const engDesc = formData.get("engDesc");
    const arabicDesc = formData.get("arabicDesc");
    const engCat = formData.get("engCat");
    const arbCat = formData.get("arbCat");

    // ✅ Handle structured content for editing (same as POST)
    const contentJson = formData.get("content");
    let content = [];
    if (contentJson) {
      try {
        content = JSON.parse(contentJson);
      } catch (err) {
        throw new Error("Invalid JSON format for content");
      }
    }

    // ✅ Get existing blog to merge current images
    const { data: existingBlog } = await supabase
      .from("blogs")
      .select("images")
      .eq("id", id)
      .single();

    // ✅ Handle multiple image files (same as POST)
    const files = formData.getAll("images");
    const imageUrls = [];

    for (const file of files) {
      if (file) {
        const fileExt = file.name.split(".").pop();
        const fileName = `${Date.now()}-${Math.random()}.${fileExt}`;
        const buffer = Buffer.from(await file.arrayBuffer());

        const { error: uploadError } = await supabase.storage
          .from("CreativeMark")
          .upload(fileName, buffer, { contentType: file.type });

        if (uploadError) throw uploadError;

        const { data: urlData, error: urlError } = supabase.storage
          .from("CreativeMark")
          .getPublicUrl(fileName);

        if (urlError) throw urlError;
        imageUrls.push(urlData.publicUrl);
      }
    }

    let updateFields = {
      eng_title: engTitle,
      arb_title: arabicTitle,
      eng_description: engDesc,
      arb_description: arabicDesc,
      category_eng: engCat,
      category_arb: arbCat,
      content,
    };

    // ✅ Merge existing and new images if new ones uploaded
    if (imageUrls.length > 0) {
      let existingImages = [];
      try {
        if (existingBlog?.images && Array.isArray(existingBlog.images)) {
          existingImages = existingBlog.images;
        }
      } catch {
        // If not an array, convert to array
        existingImages = existingBlog?.images ? [existingBlog.images] : [];
      }
      // Combine existing and new images
      updateFields.images = [...existingImages, ...imageUrls];
    }
    // If no new images, keep existing (don't update images field)

    const { data, error } = await supabase
      .from("blogs")
      .update(updateFields)
      .eq("id", id)
      .select();

    if (error) throw error;

    return new Response(JSON.stringify({ data }), { status: 200 });
  } catch (err) {
    console.error("Error in PATCH /api/blogs:", err);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}

// ================= DELETE (Remove Blog) =================
export async function DELETE(req) {
  try {
    const { id } = await req.json(); // expects { "id": number }

    const { data, error } = await supabase
      .from("blogs")
      .delete()
      .eq("id", id);

    if (error) throw error;

    return new Response(JSON.stringify({ success: true, data }), { status: 200 });
  } catch (err) {
    console.error("Error in DELETE /api/blogs:", err);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
