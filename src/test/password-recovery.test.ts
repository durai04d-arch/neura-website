import { beforeEach, describe, expect, it, vi } from "vitest";

const auth = vi.hoisted(() => ({ resetPasswordForEmail: vi.fn(), updateUser: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { auth } }));
import { isRecoveryHash, resetRecoveredPassword, sendPasswordReset } from "@/lib/password-recovery";

describe("password recovery", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    auth.resetPasswordForEmail.mockResolvedValue({ error: null });
    auth.updateUser.mockResolvedValue({ error: null });
  });
  it("sends recovery to the public reset page on the current host", async () => {
    await sendPasswordReset(" student@example.com ", "https://neuraaisolutions.vercel.app");
    expect(auth.resetPasswordForEmail).toHaveBeenCalledWith("student@example.com", {
      redirectTo: "https://neuraaisolutions.vercel.app/reset-password",
    });
  });
  it("identifies recovery links, not ordinary sign-in links", () => {
    expect(isRecoveryHash("#type=recovery&access_token=example")).toBe(true);
    expect(isRecoveryHash("#type=signup")).toBe(false);
    expect(isRecoveryHash("")).toBe(false);
  });
  it("updates a recovery password without requesting the current password", async () => {
    await resetRecoveredPassword("new-test-password", "new-test-password");
    expect(auth.updateUser).toHaveBeenCalledWith({ password: "new-test-password" });
  });
  it("rejects mismatched passwords before updating the account", async () => {
    await expect(resetRecoveredPassword("new-test-password", "different-password")).rejects.toThrow("don't match");
    expect(auth.updateUser).not.toHaveBeenCalled();
  });
});