import { createClient } from "@supabase/supabase-js";
import BlogDetailsClient from "@/components/frontend/Blogs/BlogDetails";

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function generateMetadata(props) {
  const { slug, locale } = await props.params;

  try {
    const { data } = await supabase
      .from("blogs")
      .select("*")
      .eq("slug", slug)
      .single();

    if (!data) {
      return {
        title: "Blog Not Found | CreativeMark",
        description: "Requested blog not found.",
      };
    }

    const isArabic = locale === "ar";

    const title = isArabic
      ? data.arb_title || data.eng_title
      : data.eng_title || data.arb_title;

    const description = isArabic
      ? data.arb_description || data.eng_description
      : data.eng_description || data.arb_description;

    const image = data?.images?.[0] || "/default-og.jpg";

    const baseUrl = "https://www.creativemaark.com";
    const canonicalUrl = `${baseUrl}/${locale}/blogdetails/${slug}`;

    return {
      title: `${title} | CreativeMark`,
      description,
      alternates: {
        canonical: canonicalUrl,
        languages: {
          en: `${baseUrl}/en/blogdetails/${slug}`,
          ar: `${baseUrl}/ar/blogdetails/${slug}`,
        },
      },
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: "CreativeMark",
        type: "article",
        images: [image],
        locale: isArabic ? "ar_SA" : "en_US",
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [image],
      },
    };
  } catch (error) {
    console.error("Metadata Error:", error);
    return {
      title: "CreativeMark Blog",
      description: "Business insights & Saudi company formation.",
    };
  }
}

export default async function BlogDetailsPage(props) {
  const { slug } = await props.params;

  try {
    const { data } = await supabase
      .from("blogs")
      .select("*")
      .eq("slug", slug)
      .single();

    if (!data) {
      return (
        <div className="bg-[#0a0a0a] min-h-screen flex items-center justify-center">
          <p className="text-white text-xl">Blog not found</p>
        </div>
      );
    }

    return <BlogDetailsClient blog={data} />;
  } catch (error) {
    console.error("Fetch Error:", error);
    return (
      <div className="bg-[#0a0a0a] min-h-screen flex items-center justify-center">
        <p className="text-red-400 text-xl">Error loading blog</p>
      </div>
    );
  }
}
