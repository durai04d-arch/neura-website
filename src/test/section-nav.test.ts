import { describe, expect, it } from "vitest";

import { activeSectionIndex } from "@/components/site/section-nav";

describe("Section sub-bar current section", () => {
  it("starts on the first section", () => expect(activeSectionIndex([200, 900, 1600], 150)).toBe(0));
  it("follows the section that has scrolled to the top", () => expect(activeSectionIndex([-1400, -700, 0, 700], 150)).toBe(2));
  it("stays on the last section past the end", () => expect(activeSectionIndex([-3000, -2000, -1000], 150)).toBe(2));
});
