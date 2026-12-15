import { projectsPage } from "@/app/data/pages";
import { ProjectsContent } from "./ProjectsContent";

export const metadata = {
  title: projectsPage.title,
  description: projectsPage.metaDescription,
  alternates: { canonical: "/projects" },
};

export default function Page() {
  return <ProjectsContent />;
}
