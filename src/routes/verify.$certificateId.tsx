import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, Printer, ShieldX } from "lucide-react";
import { useEffect, useState } from "react";
import { z } from "zod";
import { CertificateDocument } from "@/components/learn/certificate-view";
import { SiteFrame } from "@/components/site/site-frame";
import { Button } from "@/components/ui/button";
import { getCourse } from "@/lib/courses";
import { sharedCertificateQueryOptions } from "@/lib/certificate.functions";
import { verificationUrl } from "@/lib/certificate-sharing";

export const Route = createFileRoute("/verify/$certificateId")({
  loader: async ({ context, params }) => {
    if (!z.string().uuid().safeParse(params.certificateId).success) return null;
    return context.queryClient.ensureQueryData(sharedCertificateQueryOptions(params.certificateId));
  },
  head: ({ loaderData }) => ({ meta: [
    { title: loaderData ? `${loaderData.courseTitle} — Verified NEURA Certificate` : "Certificate unavailable — NEURA" },
    { name: "description", content: "Check the authenticity of a NEURA course completion certificate." },
    { property: "og:title", content: loaderData ? `${loaderData.courseTitle} — Verified NEURA Certificate` : "Certificate unavailable — NEURA" },
    { property: "og:description", content: "Verify course completion and the final project award from Neura AI Solutions." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" },
  ] }),
  component: VerifyRoute,
  errorComponent: () => <Unavailable temporary />,
});

function Unavailable({ temporary = false }: { temporary?: boolean }) {
  return <SiteFrame><div className="learn-empty"><ShieldX aria-hidden="true" /><h1 className="site-display">{temporary ? "Verification is temporarily unavailable." : "Certificate not available."}</h1><p>{temporary ? "Please try again shortly." : "This link is invalid, or the learner has disabled public verification."}</p><Button asChild><Link to="/courses">Explore NEURA courses</Link></Button></div></SiteFrame>;
}

function VerifyRoute() {
  const data = Route.useLoaderData();
  return data ? <VerifiedCertificate /> : <Unavailable />;
}

function VerifiedCertificate() {
  const { certificateId } = Route.useParams();
  const { data } = useSuspenseQuery(sharedCertificateQueryOptions(certificateId));
  const [origin, setOrigin] = useState("");
  useEffect(() => setOrigin(window.location.origin), []);
  const course = data ? getCourse(data.course_id) : undefined;
  if (!data || !course) return <Unavailable />;
  return <SiteFrame><div className="certificate-page">
    <div className="verification-heading"><p className="verification-status"><BadgeCheck /> Verified by Neura AI Solutions</p><Button variant="outline" onClick={() => window.print()}><Printer /> Print or save as PDF</Button></div>
    <CertificateDocument course={course} name={data.learner_name} certificate={{ id: data.certificate_id, course_id: data.course_id, issued_at: data.issued_at }} {...(origin ? { url: verificationUrl(origin, certificateId) } : {})} />
    <section className="verification-skills"><h2 className="site-display learn-heading">Completed curriculum</h2><ul>{data.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></section>
  </div></SiteFrame>;
}