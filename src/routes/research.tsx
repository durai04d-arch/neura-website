import { createFileRoute } from "@tanstack/react-router";

import { PublicPage } from "@/components/site/site-frame";
import { sitePages } from "@/lib/site-content";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "Research — The Technologies Shaping Tomorrow" },
      {
        name: "description",
        content:
          "Research and inquiry help learners ask where a technology matters, what it changes and what should come next.",
      },
      { property: "og:title", content: "Research at NEURA" },
      {
        property: "og:description",
        content: "Stay curious about the technologies shaping tomorrow.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResearchPage,
});

function ResearchPage() {
  return <PublicPage page={sitePages.research} />;
}
