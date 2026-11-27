import { createFileRoute } from "@tanstack/react-router";
import { ResetPasswordPage } from "@/components/learn/reset-password-page";

export const Route = createFileRoute("/reset-password")({
  head: () => ({ meta: [
    { title: "Reset Password — NEURA Student Portal" },
    { name: "description", content: "Securely reset your NEURA student account password using your email recovery link." },
    { property: "og:title", content: "Reset Password — NEURA Student Portal" },
    { property: "og:description", content: "Set a new password for your NEURA student account." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  component: ResetPasswordPage,
});