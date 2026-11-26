import { describe, expect, it } from "vitest";

import { averageProgress, canChangeAdminRoles, canRevokeAdmin } from "@/lib/admin-rules";

describe("admin access rules", () => {
  it("only lets an account the database marked as admin change admin access", () => {
    expect(canChangeAdminRoles(true)).toBe(true);
    expect(canChangeAdminRoles(false)).toBe(false);
    expect(canChangeAdminRoles(undefined)).toBe(false);
  });

  it("never removes the last remaining admin", () => {
    expect(canRevokeAdmin(["owner-1"], "owner-1")).toBe(false);
    expect(canRevokeAdmin(["owner-1", "helper-2"], "owner-1")).toBe(true);
  });

  it("refuses to revoke an account that is not an admin", () => {
    expect(canRevokeAdmin(["owner-1", "helper-2"], "learner-9")).toBe(false);
  });

  it("averages course progress and reports no progress without registrations", () => {
    expect(averageProgress([100, 50])).toBe(75);
    expect(averageProgress([])).toBe(0);
  });
});
