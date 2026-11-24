import { createFileRoute } from "@tanstack/react-router";

import { PublicPage } from "@/components/site/site-frame";
import { sitePages } from "@/lib/site-content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About NEURA — A Place for Ideas to Become Useful Skills" },
      {
        name: "description",
        content:
          "NEURA brings learners, educators, institutions and industry together around practical learning in AI, machine learning and connected technologies.",
      },
      { property: "og:title", content: "About NEURA" },
      {
        property: "og:description",
        content: "A place for ideas to become useful skills.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return <PublicPage page={sitePages.about} />;
}
