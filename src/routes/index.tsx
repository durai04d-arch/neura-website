import { createFileRoute } from "@tanstack/react-router";

import { PlatformExperience } from "@/components/site/platform-experience";
import { SiteHeader } from "@/components/site/site-frame";
import { BangaloreHome, PaloAltoHome, SalesforceHome } from "@/components/site/flavor-homes";
import { useFlavor } from "@/components/site/flavor-switcher";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NEURA — Intelligence in Motion" },
      {
        name: "description",
        content:
          "NEURA helps students, educators and industry partners turn AI, ML and IoT ideas into intelligent solutions that work in the real world.",
      },
      { property: "og:title", content: "NEURA — Intelligence in Motion" },
      {
        property: "og:description",
        content:
          "A learning ecosystem that turns curiosity into capability across AI, machine learning and connected technologies.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [flavor] = useFlavor();
  return (
    <div className="site-shell">
      <SiteHeader />
      {flavor === "paloalto" ? <PaloAltoHome /> : flavor === "salesforce" ? <SalesforceHome /> : flavor === "bangalore" ? <BangaloreHome /> : <PlatformExperience />}
    </div>
  );
}
