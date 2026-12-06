import { redirect } from "next/navigation";
import { CONTENT } from "../../../content/content";

export function generateStaticParams() {
  return CONTENT.projects
    .filter((p) => p.visibility === "public")
    .map((p) => ({ slug: p.slug }));
}

export default function ProjectRedirect({ params }: { params: { slug: string } }) {
  redirect(`/work/${params.slug}`);
}
