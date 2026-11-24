import { createFileRoute } from "@tanstack/react-router";

import { PublicPage } from "@/components/site/site-frame";
import { sitePages } from "@/lib/site-content";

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
  return <PublicPage page={sitePages.programs} />;
}
