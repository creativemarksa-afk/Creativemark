// app/api/projects/route.js
import { supabase } from '../../../lib/supabase';


async function uploadFile(file, folder = '') {
  try {
    if (!file || file.size === 0) return null;
    const fileName = `${folder}${Date.now()}_${file.name}`;

    const { error: uploadError } = await supabase.storage
      .from('Projects')
      .upload(fileName, await file.arrayBuffer(), { contentType: file.type });

    if (uploadError) throw uploadError;

    const { data: { publicUrl }, error: urlError } = supabase.storage
      .from('Projects')
      .getPublicUrl(fileName);

    if (urlError) throw urlError;

    return publicUrl; // ✅ Now this is the correct URL
  } catch (err) {
    console.error('Upload failed:', err);
    throw err;
  }
}



// --- POST ---
export async function POST(req) {
  try {
    const formData = await req.formData();
    const engTitle = formData.get('engTitle');
    const arbTitle = formData.get('arbTitle');
    const engDescription = formData.get('engDescription');
    const arbDescription = formData.get('arbDescription');
    const mainImage = formData.get('mainImage');

    if (!engTitle || !arbTitle || !engDescription || !arbDescription || !mainImage) {
      return new Response(JSON.stringify({ error: 'All fields are required' }), { status: 400 });
    }

    // Upload main image
    const mainImageUrl = await uploadFile(mainImage, 'main/');

    // Upload gallery images
    const galleryFiles = Array.from(formData.getAll('gallery') || []).filter(f => f && f.size > 0);
    const galleryUrls = [];
    for (const file of galleryFiles) {
      const url = await uploadFile(file, 'gallery/');
      if (url) galleryUrls.push(url);
    }

    // Insert into DB
    const { data, error } = await supabase
      .from('projects')
      .insert([{ engTitle, arbTitle, engDescription, arbDescription, mainImage: mainImageUrl, gallery: galleryUrls }])
      .select();

    if (error) throw error;
    return new Response(JSON.stringify({ data }), { status: 201 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}

// --- PATCH ---
export async function PATCH(req) {
  try {
    const formData = await req.formData();
    const id = formData.get('id');
    if (!id) return new Response(JSON.stringify({ error: 'Project ID required' }), { status: 400 });

    const engTitle = formData.get('engTitle');
    const arbTitle = formData.get('arbTitle');
    const engDescription = formData.get('engDescription');
    const arbDescription = formData.get('arbDescription');
    const mainImage = formData.get('mainImage');

    const updates = { engTitle, arbTitle, engDescription, arbDescription };

    if (mainImage && mainImage.size > 0) {
      updates.mainImage = await uploadFile(mainImage, 'main/');
    }

    const galleryFiles = Array.from(formData.getAll('gallery') || []).filter(f => f && f.size > 0);
    if (galleryFiles.length > 0) {
      const galleryUrls = [];
      for (const file of galleryFiles) {
        const url = await uploadFile(file, 'gallery/');
        if (url) galleryUrls.push(url);
      }
      if (galleryUrls.length > 0) updates.gallery = galleryUrls;
    }

    const { data, error } = await supabase
      .from('projects')
      .update(updates)
      .eq('id', id)
      .select();

    if (error) throw error;
    return new Response(JSON.stringify({ data }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}

// --- GET PROJECTS ---
export async function GET() {
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return new Response(JSON.stringify({ data }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}

// --- DELETE PROJECT ---
export async function DELETE(req) {
  try {
    const { id } = await req.json();
    if (!id) return new Response(JSON.stringify({ error: 'Project ID required' }), { status: 400 });

    const { data, error } = await supabase
      .from('projects')
      .delete()
      .eq('id', id)
      .select();

    if (error) throw error;
    return new Response(JSON.stringify({ data }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
