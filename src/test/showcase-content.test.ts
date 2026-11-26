import { describe, expect, it } from "vitest";

import { showcasePages } from "@/lib/showcase-content";

describe("Programs page figures", () => {
  const stats = showcasePages.programs.sections.find((section) => section.kind === "stats");
  const valueOf = (label: string) =>
    stats?.kind === "stats" ? stats.items.find((item) => item.label === label)?.value : undefined;

  it("shows 5 core programs", () => expect(valueOf("Core programs")).toBe("5"));
  it("shows 42 lessons", () => expect(valueOf("Lessons")).toBe("42"));
  it("shows 105 assessment questions", () => expect(valueOf("Assessment questions")).toBe("105"));
});
