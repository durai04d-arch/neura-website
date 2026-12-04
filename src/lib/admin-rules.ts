/** Pure access and reporting rules, kept apart from the UI so they can be tested. */

/** Only an account the database has marked as admin may open the admin console. */
export function canAccessAdmin(isAdmin: boolean | undefined): boolean {
  return isAdmin === true;
}

/** Average progress across a course's registrations; no registrations means no progress. */
export function averageProgress(progresses: readonly number[]): number {
  if (progresses.length === 0) return 0;
  const total = progresses.reduce((sum, value) => sum + value, 0);
  return Math.round(total / progresses.length);
}
