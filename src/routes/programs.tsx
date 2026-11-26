import { createFileRoute } from "@tanstack/react-router";

import { ShowcasePage } from "@/components/site/showcase-page";
import { showcasePages } from "@/lib/showcase-content";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Programs — Build a Foundation, Then Make Something Real" },
      {
        name: "description",
        content:
          "Practical learning in AI, IoT, cloud computing, web development and data science, from fundamentals to applied work.",
      },
      { property: "og:title", content: "NEURA Programs" },
      {
        property: "og:description",
        content: "Build a foundation. Then make something real.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProgramsPage,
});

function ProgramsPage() {
  return <ShowcasePage page={showcasePages.programs} />;
}
