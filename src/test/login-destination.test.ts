import { describe, expect, it } from "vitest";
import { loginDestination } from "@/lib/login-destination";

describe("shared email login destination", () => {
  it("takes students to courses for enrollment", () => {
    expect(loginDestination(undefined, false)).toBe("/courses");
  });
  it("always takes existing admins to the separate console", () => {
    expect(loginDestination(undefined, true)).toBe("/admin");
    expect(loginDestination("/courses/ai-fundamentals", true)).toBe("/admin");
    expect(loginDestination("/dashboard", true)).toBe("/admin");
  });
  it("preserves the chosen course after login", () => {
    expect(loginDestination("/courses/ai-fundamentals", false)).toBe("/courses/ai-fundamentals");
  });
  it("rejects external redirects", () => {
    expect(loginDestination("//example.com", false)).toBe("/courses");
    expect(loginDestination("/\\example.com", false)).toBe("/courses");
  });
});