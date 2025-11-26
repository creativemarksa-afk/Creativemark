import { createClient } from "@supabase/supabase-js";
import ProjectsClient from "./ProjectsClient";

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export const metadata = {
  title: "Our Projects - Portfolio & Case Studies | Creativemark",
  description: "Explore our successful business projects and case studies. See how we've helped startups and entrepreneurs achieve their goals through innovative solutions and strategic consulting.",
  keywords: [
    "business projects",
    "case studies",
    "portfolio",
    "startup success stories",
    "business consulting projects",
    "company formation projects",
    "branding projects",
    "Creativemark portfolio"
  ],
  openGraph: {
    title: "Business Projects & Success Stories | Creativemark",
    description: "Discover our portfolio of successful business projects and case studies showcasing our expertise in company formation, branding, and growth strategies.",
    url: "https://www.creativemaark.com/projects",
    siteName: "Creativemark",
    images: [
      {
        url: "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
        width: 1200,
        height: 630,
        alt: "Creativemark Business Projects Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Business Projects Portfolio | Creativemark",
    description: "Explore our successful business projects and case studies.",
    images: ["https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png"],
    site: "@creativemark7",
  },
  alternates: {
    canonical: "https://www.creativemaark.com/projects",
    languages: {
      'en': 'https://www.creativemaark.com/projects',
      'ar': 'https://www.creativemaark.com/projects',
    },
  },
};

export default async function ProjectsPage() {
  try {
    const { data: projects, error } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching projects:", error);
    }

    return <ProjectsClient initialProjects={projects || []} />;
  } catch (err) {
    console.error("Error in ProjectsPage:", err);
    return <ProjectsClient initialProjects={[]} />;
  }
}