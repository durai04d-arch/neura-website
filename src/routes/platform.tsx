import { createFileRoute } from "@tanstack/react-router";

import { ShowcasePage } from "@/components/site/showcase-page";
import { showcasePages } from "@/lib/showcase-content";

export const Route = createFileRoute("/platform")({
  head: () => ({
    meta: [
      { title: "The NEURA Platform — Curiosity into Capability" },
      {
        name: "description",
        content:
          "A connected learning journey brings structured courses, guided practice, progress and achievement into one place.",
      },
      { property: "og:title", content: "The NEURA Platform" },
      {
        property: "og:description",
        content: "Everything you need to turn curiosity into capability.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PlatformPage,
});

function PlatformPage() {
  return <ShowcasePage page={showcasePages.platform} />;
}
