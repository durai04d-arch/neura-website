import { describe, expect, it } from "vitest";

import { averageProgress, canAccessAdmin } from "@/lib/admin-rules";

describe("admin access rules", () => {
  it("allows only an account the database marked as admin", () => {
    expect(canAccessAdmin(true)).toBe(true);
    expect(canAccessAdmin(false)).toBe(false);
    expect(canAccessAdmin(undefined)).toBe(false);
  });

  it("averages course progress and reports no progress without registrations", () => {
    expect(averageProgress([100, 50])).toBe(75);
    expect(averageProgress([])).toBe(0);
  });
});
