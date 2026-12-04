/** Navigation only; admin data access remains enforced by existing server checks. */
export function loginDestination(redirect: string | undefined, isAdmin: boolean): string {
  // Admins never enter a student workspace, even when the link targeted a course.
  if (isAdmin) return "/admin";
  if (redirect?.startsWith("/") && !redirect.startsWith("//") && !redirect.includes("\\")) return redirect;
  return "/courses";
}