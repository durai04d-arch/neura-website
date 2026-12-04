import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => {
  const eq = vi.fn();
  const query = { select: vi.fn(), eq, order: vi.fn(), limit: vi.fn(), insert: vi.fn() };
  return { query, getUser: vi.fn(), from: vi.fn(), rpc: vi.fn() };
});
vi.mock("@/integrations/supabase/client", () => ({
  supabase: { auth: { getUser: mocks.getUser }, from: mocks.from, rpc: mocks.rpc },
}));
import { certificatesQueryOptions, enrollInCourse, enrollmentsQueryOptions } from "@/lib/learner";

describe("personal student access", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.getUser.mockResolvedValue({ data: { user: { id: "student-123" } }, error: null });
    mocks.rpc.mockResolvedValue({ data: false, error: null });
    mocks.from.mockReturnValue(mocks.query);
    mocks.query.select.mockReturnValue(mocks.query);
    mocks.query.eq.mockReturnValue(mocks.query);
    mocks.query.order.mockReturnValue(mocks.query);
    mocks.query.limit.mockResolvedValue({ data: [], error: null });
    mocks.query.insert.mockResolvedValue({ error: null });
  });

  it("scopes courses to the signed-in student without requiring an admin role", async () => {
    const queryFn = enrollmentsQueryOptions.queryFn;
    if (typeof queryFn !== "function") throw new Error("Missing course query");
    await queryFn({ client: {} as never, queryKey: ["enrollments"], signal: new AbortController().signal, meta: undefined });
    expect(mocks.from).toHaveBeenCalledWith("course_enrollments");
    expect(mocks.query.eq).toHaveBeenCalledWith("user_id", "student-123");
  });

  it("scopes result certificates to the signed-in student", async () => {
    const queryFn = certificatesQueryOptions.queryFn;
    if (typeof queryFn !== "function") throw new Error("Missing certificate query");
    await queryFn({ client: {} as never, queryKey: ["certificates"], signal: new AbortController().signal, meta: undefined });
    expect(mocks.query.eq).toHaveBeenCalledWith("user_id", "student-123");
  });

  it("lets a student enroll only their own account", async () => {
    await enrollInCourse("ai-fundamentals");
    expect(mocks.rpc).toHaveBeenCalledWith("has_role", { _user_id: "student-123", _role: "admin" });
    expect(mocks.query.insert).toHaveBeenCalledWith({ course_id: "ai-fundamentals", user_id: "student-123" });
  });

  it("refuses course enrollment for an admin before any write", async () => {
    mocks.rpc.mockResolvedValue({ data: true, error: null });
    await expect(enrollInCourse("ai-fundamentals")).rejects.toThrow("Admin accounts cannot enrol in student courses.");
    expect(mocks.from).not.toHaveBeenCalled();
  });
});
