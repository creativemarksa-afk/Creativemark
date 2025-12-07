import { createClient } from "@supabase/supabase-js";
import BlogDetailsClient from "@/components/frontend/Blogs/BlogDetails";

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function generateMetadata(props ) {
  try {
    const { slug } = await props.params;

    const { data } = await supabase
      .from("blogs")
      .select("*")
      .eq("slug", slug)
      .single();

    if (!data) {
      return {
        title: "Blog Not Found - CreativeMark",
        description: "Requested blog not found."
      };
    }

    const isArabic = slug.startsWith("ar-"); // language detection fallback
    const title = isArabic
      ? data.arb_title || data.eng_title
      : data.eng_title || data.arb_title;

    const description = isArabic
      ? data.arb_description || data.eng_description
      : data.eng_description || data.arb_description;

    const image = data?.images?.[0] || "/default-og-image.jpg";

    const languageBase = isArabic ? "ar" : "en";
    const canonicalUrl = `https://www.creativemaark.com/${languageBase}/blogdetails/${slug}`;

    return {
      title: `${title} | CreativeMark`,
      description: description,
      alternates: {
        canonical: canonicalUrl,
        languages: {
          en: `https://www.creativemaark.com/en/blogdetails/${slug}`,
          ar: `https://www.creativemaark.com/ar/blogdetails/${slug}`,
        }
      },
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: "CreativeMark",
        type: "article",
        images: [{ url: image }]
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [image]
      }
    };
  } catch (err) {
    console.error("Metadata error:", err);
    return {
      title: "CreativeMark Blog",
      description: "Business insights & company formation support in KSA."
    };
  }
}


export default async function BlogDetailsPage(props) {
  const { slug } = await props.params;

  try {
    const { data, error } = await supabase
      .from("blogs")
      .select("*")
      .eq("slug", slug)
      .single();

    if (error || !data) {
      return (
        <div className="bg-[#0a0a0a] min-h-screen flex items-center justify-center">
          <p className="text-white text-center text-xl">Blog not found</p>
        </div>
      );
    }

    return <BlogDetailsClient blog={data} />;
  } catch (err) {
    console.error("Error fetching blog:", err);
    return (
      <div className="bg-[#0a0a0a] min-h-screen flex items-center justify-center">
        <p className="text-red-400 text-center text-xl">Error loading blog</p>
      </div>
    );
  }
}
