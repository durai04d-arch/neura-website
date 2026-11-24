import { createFileRoute } from "@tanstack/react-router";

import { PublicPage } from "@/components/site/site-frame";
import { sitePages } from "@/lib/site-content";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact NEURA — Let’s Start With What You Want to Explore" },
      {
        name: "description",
        content:
          "Whether you are a learner, educator, institution or industry partner, a good conversation starts with the outcome you want to create.",
      },
      { property: "og:title", content: "Contact NEURA" },
      {
        property: "og:description",
        content: "Let’s start with what you want to explore.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return <PublicPage page={sitePages.contact} />;
}
