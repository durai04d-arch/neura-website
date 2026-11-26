import { createFileRoute } from "@tanstack/react-router";

import { ShowcasePage } from "@/components/site/showcase-page";
import { showcasePages } from "@/lib/showcase-content";

export const Route = createFileRoute("/solutions")({
  head: () => ({
    meta: [
      { title: "Solutions — Learning That Meets People Where They Are" },
      {
        name: "description",
        content:
          "NEURA supports learners and the people who help them learn, from the first question to a working project.",
      },
      { property: "og:title", content: "NEURA Solutions" },
      {
        property: "og:description",
        content: "Learning that meets people where they are.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SolutionsPage,
});

function SolutionsPage() {
  return <ShowcasePage page={showcasePages.solutions} />;
}
