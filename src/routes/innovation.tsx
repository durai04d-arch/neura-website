import { createFileRoute } from "@tanstack/react-router";

import { PublicPage } from "@/components/site/site-frame";
import { sitePages } from "@/lib/site-content";

export const Route = createFileRoute("/innovation")({
  head: () => ({
    meta: [
      { title: "Innovation — When Disciplines Connect" },
      {
        name: "description",
        content:
          "NEURA creates room to investigate emerging technologies, test ideas and learn through thoughtful experimentation.",
      },
      { property: "og:title", content: "Innovation at NEURA" },
      {
        property: "og:description",
        content: "Explore what becomes possible when disciplines connect.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: InnovationPage,
});

function InnovationPage() {
  return <PublicPage page={sitePages.innovation} />;
}
