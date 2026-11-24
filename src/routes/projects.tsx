import { createFileRoute } from "@tanstack/react-router";

import { PublicPage } from "@/components/site/site-frame";
import { sitePages } from "@/lib/site-content";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Learning Becomes Memorable When You Build" },
      {
        name: "description",
        content:
          "Projects give learners a way to bring concepts together, make decisions and see their ideas take shape through practice.",
      },
      { property: "og:title", content: "NEURA Projects" },
      {
        property: "og:description",
        content: "Learning becomes memorable when you build.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return <PublicPage page={sitePages.projects} />;
}
