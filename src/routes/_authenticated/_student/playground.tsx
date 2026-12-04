import { createFileRoute } from "@tanstack/react-router";

import { LearnError } from "@/components/learn/dashboard-page";
import { PlaygroundPage } from "@/components/learn/project-pages";

export const Route = createFileRoute("/_authenticated/_student/playground")({
  head: () => ({
    meta: [
      { title: "Coding Playground — NEURA Student Portal" },
      { name: "description", content: "Write and run Python, JavaScript and HTML in your browser." },
      { property: "og:title", content: "Coding Playground — NEURA Student Portal" },
      { property: "og:description", content: "Write and run Python, JavaScript and HTML in your browser." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: PlaygroundPage,
  errorComponent: LearnError,
  notFoundComponent: () => <LearnError error={new Error("Page not found.")} />,
});
