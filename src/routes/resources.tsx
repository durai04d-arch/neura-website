import { createFileRoute } from "@tanstack/react-router";

import { PublicPage } from "@/components/site/site-frame";
import { sitePages } from "@/lib/site-content";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Resources — A Clearer Path Through Complex Ideas" },
      {
        name: "description",
        content:
          "Learning resources that make technical subjects easier to approach, revisit and apply at the moment they are needed.",
      },
      { property: "og:title", content: "NEURA Resources" },
      {
        property: "og:description",
        content: "A clearer path through complex ideas.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResourcesPage,
});

function ResourcesPage() {
  return <PublicPage page={sitePages.resources} />;
}
