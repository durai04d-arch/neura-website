import { createFileRoute } from "@tanstack/react-router";

import { CourseCataloguePage } from "@/components/site/site-frame";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Learning Catalogue — Choose a Direction, Build a Skill" },
      {
        name: "description",
        content:
          "Explore the subjects currently represented in the NEURA learning catalogue, from AI fundamentals to full-stack web development.",
      },
      { property: "og:title", content: "NEURA Learning Catalogue" },
      {
        property: "og:description",
        content: "Choose a direction. Build a skill.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CourseCataloguePage,
});
