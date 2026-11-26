/** Pure rules for who may change admin access. Kept apart from the UI so they can be tested. */

/** Only an account the database has marked as admin may change admin access. */
export function canChangeAdminRoles(isAdmin: boolean | undefined): boolean {
  return isAdmin === true;
}

/** The last remaining admin can never be removed, so the portal is never left unmanaged. */
export function canRevokeAdmin(adminIds: readonly string[], targetUserId: string): boolean {
  if (!adminIds.includes(targetUserId)) return false;
  return adminIds.length > 1;
}

/** Average progress across a course's registrations; no registrations means no progress. */
export function averageProgress(progresses: readonly number[]): number {
  if (progresses.length === 0) return 0;
  const total = progresses.reduce((sum, value) => sum + value, 0);
  return Math.round(total / progresses.length);
}
