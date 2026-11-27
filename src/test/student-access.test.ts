import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => {
  const eq = vi.fn();
  const query = { select: vi.fn(), eq, order: vi.fn(), limit: vi.fn() };
  return { query, getUser: vi.fn(), from: vi.fn() };
});
vi.mock("@/integrations/supabase/client", () => ({
  supabase: { auth: { getUser: mocks.getUser }, from: mocks.from },
}));
import { certificatesQueryOptions, enrollmentsQueryOptions } from "@/lib/learner";

describe("personal student reads", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.getUser.mockResolvedValue({ data: { user: { id: "student-123" } }, error: null });
    mocks.from.mockReturnValue(mocks.query);
    mocks.query.select.mockReturnValue(mocks.query);
    mocks.query.eq.mockReturnValue(mocks.query);
    mocks.query.order.mockReturnValue(mocks.query);
    mocks.query.limit.mockResolvedValue({ data: [], error: null });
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
});