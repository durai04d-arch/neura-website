import { createFileRoute } from "@tanstack/react-router";

import { LearnError } from "@/components/learn/dashboard-page";
import { HelpPage } from "@/components/learn/help-page";

export const Route = createFileRoute("/_authenticated/_student/help")({
  head: () => ({
    meta: [
      { title: "Help — NEURA Student Portal" },
      { name: "description", content: "Quick answers and an AI help assistant for the NEURA learning portal." },
      { property: "og:title", content: "Help — NEURA Student Portal" },
      { property: "og:description", content: "Quick answers and an AI help assistant for the NEURA learning portal." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: HelpPage,
  errorComponent: LearnError,
  notFoundComponent: () => <LearnError error={new Error("Page not found.")} />,
});
