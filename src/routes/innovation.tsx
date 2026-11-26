import { createFileRoute } from "@tanstack/react-router";

import { ShowcasePage } from "@/components/site/showcase-page";
import { showcasePages } from "@/lib/showcase-content";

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
  return <ShowcasePage page={showcasePages.innovation} />;
}
