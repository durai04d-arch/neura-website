import { createFileRoute } from "@tanstack/react-router";

import { PublicPage } from "@/components/site/site-frame";
import { sitePages } from "@/lib/site-content";

export const Route = createFileRoute("/academic-hub")({
  head: () => ({
    meta: [
      { title: "Academic Hub — Teaching, Learning and Collaboration" },
      {
        name: "description",
        content:
          "The Academic Hub connects structured learning with practical exploration for educators, students and academic partners.",
      },
      { property: "og:title", content: "NEURA Academic Hub" },
      {
        property: "og:description",
        content: "A shared space for teaching, learning and collaboration.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AcademicHubPage,
});

function AcademicHubPage() {
  return <PublicPage page={sitePages.academicHub} />;
}
