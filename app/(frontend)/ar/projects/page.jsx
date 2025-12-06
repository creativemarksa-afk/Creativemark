import ProjectsClient from "../../en/projects/ProjectsClient";

async function getProjects() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/projects`, { cache: "no-store" });
  const { data } = await res.json();
  return data;
}

export const metadata = {
  title: "مشاريعنا - المحفظة ودراسات الحالة | كرييتيف مارك",
  description: "استكشف مشاريعنا الأعمال الناجحة ودراسات الحالة. شاهد كيف ساعدنا الشركات الناشئة ورواد الأعمال على تحقيق أهدافهم من خلال حلول مبتكرة واستشارات استراتيجية.",
  keywords: [
    "business projects",
    "case studies",
    "portfolio",
    "startup success stories",
    "business consulting projects",
    "company formation projects",
    "branding projects",
    "Creativemark portfolio",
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
    title: "مشاريع الأعمال وقصص النجاح | كرييتيف مارك",
    description: "اكتشف محفظتنا من مشاريع الأعمال الناجحة ودراسات الحالة التي تظهر خبرتنا في تأسيس الشركات، العلامات التجارية، واستراتيجيات النمو.",
    url: "https://www.creativemaark.com/ar/projects",
    siteName: "Creativemark",
    images: [
      {
        url: "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
        width: 1200,
        height: 630,
        alt: "محفظة مشاريع الأعمال كرييتيف مارك",
      },
    ],
    locale: "ar_SA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "محفظة مشاريع الأعمال | كرييتيف مارك",
    description: "استكشف مشاريعنا الأعمال الناجحة ودراسات الحالة.",
    images: ["https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png"],
    site: "@creativemark7",
  },
  alternates: {
    canonical: "https://www.creativemaark.com/ar/projects",
    languages: {
      'en': 'https://www.creativemaark.com/en/projects',
      'ar': 'https://www.creativemaark.com/ar/projects',
    },
  },
};

export default async function ProjectsAR() {
  const initialProjects = await getProjects();
  return <ProjectsClient initialProjects={initialProjects} />;
}
