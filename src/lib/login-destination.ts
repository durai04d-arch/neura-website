/** Navigation only; admin data access remains enforced by existing server checks. */
export function loginDestination(redirect: string | undefined, isAdmin: boolean): string {
  if (redirect?.startsWith("/") && !redirect.startsWith("//") && !redirect.includes("\\")) return redirect;
  return isAdmin ? "/admin" : "/courses";
}