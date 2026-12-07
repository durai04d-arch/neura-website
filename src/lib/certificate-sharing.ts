export function verificationUrl(origin: string, id: string): string {
  return new URL(`/verify/${encodeURIComponent(id)}`, origin).href;
}

export function linkedInCredentialUrl(origin: string, certificate: { id: string; issued_at: string }, title: string): string {
  const date = new Date(certificate.issued_at);
  const params = new URLSearchParams({
    startTask: "CERTIFICATION_NAME", name: title, organizationName: "Neura AI Solutions",
    issueYear: String(date.getUTCFullYear()), issueMonth: String(date.getUTCMonth() + 1),
    certId: certificate.id, certUrl: verificationUrl(origin, certificate.id),
  });
  return `https://www.linkedin.com/profile/add?${params}`;
}