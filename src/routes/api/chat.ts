import { createFileRoute } from "@tanstack/react-router";

// Streams the private AI tutor and help bot replies; the handler checks the learner's sign-in itself.
export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { handlePortalChat } = await import("@/lib/portal-ai.server");
        return handlePortalChat(request);
      },
    },
  },
});
