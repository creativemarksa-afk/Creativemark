import ProjectsClient from "@/components/frontend/Projects/ProjectsClient";

async function getProjects() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/projects`, { cache: "no-store" });
  const { data } = await res.json();
  return data;
}

export default async function ProjectsEN() {
  const initialProjects = await getProjects();
  return <ProjectsClient initialProjects={initialProjects} />;
}
