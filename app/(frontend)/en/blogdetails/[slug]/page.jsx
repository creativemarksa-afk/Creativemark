import { createClient } from "@supabase/supabase-js";
import BlogDetailsClient from "./BlogDetailsClient";

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function generateMetadata({ params }) {
  try {
    const { slug } = params;
    const { data, error } = await supabase
      .from("blogs")
      .select("*")
      .eq("slug", slug)
      .single();

    if (error || !data) {
      return {
        title: "Blog Not Found | Creativemark",
        description: "The requested blog post could not be found.",
      };
    }

    const title = data.eng_title || data.arb_title;
    const description = data.eng_description || data.arb_description;
    const image = data.images && data.images[0];

    return {
      title: `${title} | Creativemark Blog`,
      description: description,
      keywords: [
        "business blog",
        "startup advice",
        title,
        "Creativemark",
        data.category_eng || data.category_arb || "business",
        "تأسيس شركات في السعودية",
        "فتح شركة في السعودية",
        "تأسيس شركة في الرياض",
        "شركة استشارات أعمال",
        "استشارات تأسيس شركات",
        "خدمات تأسيس شركات",
        "إنشاء شركة في السعودية",
        "تسجيل شركة جديدة",
        "تأسيس شركة فردية",
        "تأسيس منشأة للأجانب",
        "ترخيص مستثمر أجنبي",
        "خبراء تأسيس شركات",
        "فتح شركة للأجانب في السعودية",
        "خدمات تأسيس شركات بالرياض",
        "فتح سجل تجاري جديد",
        "تجديد السجل التجاري",
        "استخراج سجل تجاري",
        "فتح سجل تجاري في الرياض",
        "فتح سجل تجاري اونلاين",
        "تعديل السجل التجاري",
        "تعديلات السجل التجاري",
        "خدمة السجل التجاري",
        "خدمات السجل التجاري",
        "استخراج سجل تجاري وزارة التجارة",
        "تجديد سجل تجاري اونلاين",
        "الاستثمار في السعودية للأجانب",
        "الحصول على ترخيص مستثمر أجنبي",
        "إجراءات تأسيس شركات للأجانب",
        "فرص استثمارية في السعودية",
        "شركات الاستثمار الأجنبية",
        "استشارات أعمال في السعودية",
        "استشارات مشاريع جديدة",
        "إعداد دراسة جدوى مشاريع",
        "مكاتب دراسة جدوى في السعودية",
        "خدمات تطوير الأعمال"
      ],
      openGraph: {
        title: title,
        description: description,
        url: `https://www.creativemaark.com/blogdetails/${slug}`,
        siteName: "Creativemark",
        images: image ? [
          {
            url: image,
            width: 1200,
            height: 630,
            alt: title,
          },
        ] : [],
        locale: "en_US",
        type: "article",
        publishedTime: data.created_at,
        modifiedTime: data.updated_at || data.created_at,
        authors: [data.author || "Creativemark Team"],
        section: data.category_eng || data.category_arb || "Business",
      },
      twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
        images: image ? [image] : [],
        site: "@creativemark7",
      },
      alternates: {
        canonical: `https://www.creativemaark.com/blogdetails/${slug}`,
        languages: {
          'en': `https://www.creativemaark.com/blogdetails/${slug}`,
          'ar': `https://www.creativemaark.com/blogdetails/${slug}`,
        },
      },
    };
  } catch (err) {
    console.error("Error generating metadata:", err);
    return {
      title: "Blog | Creativemark",
      description: "Read our latest business insights and startup advice.",
    };
  }
}

export default async function BlogDetailsPage({ params }) {
  const { slug } = params;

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
