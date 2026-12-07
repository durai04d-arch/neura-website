import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { format } from "date-fns";
import { Copy, ExternalLink, Linkedin } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import neuraLogo from "@/assets/neura-logo.webp";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import type { Course } from "@/lib/courses";
import type { Certificate } from "@/lib/learner";
import { linkedInCredentialUrl, verificationUrl } from "@/lib/certificate-sharing";
import { setCertificateSharing, sharedCertificateQueryOptions } from "@/lib/certificate.functions";
import "./achievements.css";

export function CertificateDocument({ course, name, certificate, url }: { course: Course; name: string; certificate: Certificate; url?: string }) {
  return <article className="certificate" aria-label={`Certificate for ${course.title}`}>
    <img src={neuraLogo} alt="NEURA" />
    <p className="certificate__kicker">Certificate of completion</p>
    <p className="certificate__line">This certifies that</p><h1>{name}</h1>
    <p className="certificate__line">has completed every lesson and passed the final project of</p>
    <h2>{course.title}</h2><p className="certificate__project">Final project: {course.capstone.title}</p>
    <dl><div><dt>Date issued</dt><dd>{format(new Date(certificate.issued_at), "d MMMM yyyy")}</dd></div>
      <div><dt>Certificate ID</dt><dd>{certificate.id}</dd></div></dl>
    {url && <div className="certificate-qr"><QRCodeSVG value={url} level="M" marginSize={4} fgColor="var(--site-ink)" bgColor="var(--site-panel)" title="Verify this NEURA certificate" /><small>NEURA · Verify authenticity</small></div>}
  </article>;
}

export function OwnedCertificate({ course, name, certificate }: { course: Course; name: string; certificate: Certificate }) {
  const [origin, setOrigin] = useState("");
  useEffect(() => setOrigin(window.location.origin), []);
  const options = sharedCertificateQueryOptions(certificate.id);
  const shared = useQuery(options);
  const queryClient = useQueryClient();
  const setSharing = useServerFn(setCertificateSharing);
  const update = useMutation({
    mutationFn: (enabled: boolean) => setSharing({ data: { id: certificate.id, enabled } }),
    onSuccess: async () => { await queryClient.invalidateQueries({ queryKey: options.queryKey }); },
    onError: (error) => toast.error(error.message),
  });
  const url = origin && shared.data ? verificationUrl(origin, certificate.id) : "";
  return <>
    <section className="certificate-sharing" aria-label="Certificate sharing">
      <div className="certificate-sharing__toggle"><Switch id="public-certificate" checked={Boolean(shared.data)} disabled={shared.isPending || shared.isError || update.isPending} onCheckedChange={(enabled) => update.mutate(enabled)} /><label htmlFor="public-certificate">Public verification</label></div>
      <p>{shared.isError ? "Sharing settings are unavailable. " : "Your certificate is private until you enable sharing. A shared link shows your name, course and completion date to anyone with the link."}</p>
      {shared.isError && <Button variant="outline" onClick={() => void shared.refetch()}>Retry sharing settings</Button>}
      {url && <><div className="certificate-share-actions">
        <Button variant="outline" onClick={async () => { try { await navigator.clipboard.writeText(url); toast.success("Verification link copied."); } catch { toast.error("Copy the verification link below."); } }}><Copy /> Copy link</Button>
        <Button variant="outline" asChild><Link to="/verify/$certificateId" params={{ certificateId: certificate.id }} target="_blank" rel="noopener noreferrer"><ExternalLink /> Verify</Link></Button>
        <Button asChild><a href={linkedInCredentialUrl(origin, certificate, course.title)} target="_blank" rel="noopener noreferrer"><Linkedin /> Add to LinkedIn</a></Button>
      </div><label className="certificate-share-url">Verification link<input value={url} readOnly onFocus={(event) => event.currentTarget.select()} /></label></>}
    </section>
    <CertificateDocument course={course} name={shared.data?.learner_name ?? name} certificate={certificate} {...(url ? { url } : {})} />
  </>;
}