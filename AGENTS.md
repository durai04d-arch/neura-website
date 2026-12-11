<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project architecture

- Keep public pages as TanStack file routes with shared presentation in `src/components/site` and content data in `src/lib`; this keeps the public brand separate from student and admin experiences.
- Store authorization roles only in a separate protected `user_roles` table, never on profiles or auth user metadata, and verify privileges server-side to prevent client-controlled role escalation.
- Render rich marketing pages through the data-driven `ShowcasePage` component from page definitions in `src/lib/showcase-content.ts`; one renderer keeps sections and motion consistent across pages.
- Mark every navigable page section with `data-nav-label` and let the shared `SectionNav` discover them; one sub-bar then stays in sync with any page's sections without per-page link lists.
- Keep course content (lessons, YouTube video ids, notes, quizzes, final projects) in typed files under `src/lib/courses`, one file per course; the database stores only learner accounts, enrolments, progress, certificates, public discussion messages with their reports, and roles, which keeps it small and content editable without admin tooling.
- Keep every AI model call and prompt in `src/lib/portal-ai.server.ts`, loaded with a dynamic import inside server handlers; prompts are built server-side from course files so the browser can never supply instructions.
- Write public discussion messages and certificates only from server functions in `src/lib/portal.functions.ts` (learners have no insert right on those tables); this guarantees every message passed the AI check and every certificate passed the project review.
- Run learner code only in the browser (web worker or sandboxed frame) through `CodeWorkbench`; the server never executes learner code.
- Keep private AI conversations (lesson tutor, help) in browser storage via `AiChat`, never in the database; replies stream as plain text from `/api/chat`, which verifies the learner's token itself.
- Default the private assistant to deterministic course-note guidance with no model calls; retain explicit AI mode and label fallback replies so rule-based retrieval is never presented as generative AI.
- Keep lesson experiments and practice checks browser-only in `LessonLab`, use lazy-loaded Matter.js for physics, and never award certificates or saved course progress from practice output checks.
- Keep admin screens in `src/components/admin` under `/_authenticated/admin`, and let database row rules based on `has_role` decide what an admin may read or remove; the UI check is only for display.
- Wrap admin pages in `AdminFrame`, not `LearnFrame`; shared email login always sends admins to the console, the invited owner admin cannot be changed in the app, and student routes and writes reject admin accounts.
- Keep progress rules (unlocking, quiz pass, percentage) as pure functions in `src/lib/courses/progress.ts` and student UI in `src/components/learn`; rules stay testable and apart from the public brand pages.
- Read the signed-in learner through `sessionQueryOptions` in `src/lib/learner.ts`; the single auth listener in `__root.tsx` keeps it fresh, so pages never add their own listeners.
- Handle password recovery in the single root auth listener and public reset route; only an Auth-confirmed recovery event enables password updates, and recovery never asks for the old password.
- Explicitly filter student enrolments and certificates by the signed-in user; admin-wide RLS access must not mix other learners into personal pages.
- Derive student pass-status grades from completed lessons and issued certificates, not fabricated numeric marks; the current records do not retain failed attempts.
- Select Gemini text models from the authenticated native model catalog on each AI request, preferring the requested Flash family only when advertised; catalog-based fallbacks prevent unavailable model requests.
- Wrap every student page in `LearnFrame`: it shows the portal bar (no public navigation or footer) to signed-in learners and the public site frame to visitors, so the portal stays separate from the website in one place.
- Vercel builds use vercel.json with NITRO_PRESET=vercel; Lovable hosting ignores it, so both targets work from one config.
- Flavor-specific layouts live in src/components/site/flavor-homes.tsx and are chosen by useFlavor() in the route; the NEURA flavor keeps the original components so each design stays independent.
- Mount decorative pointer motion once through MotionEffects in the root; delegated, frame-throttled events cover changing designs without changing course logic or adding dependencies.
- Store opt-in certificate snapshots separately from private certificates; public verification uses a publishable client and never exposes learner emails or user IDs.
- Persist achievement events with unique reward keys; server-validated quizzes record first attempts and progress atomically, while lab/tutor participation never unlocks course progress or certificates.

- Resolve dedicated labs by course ID and exact lesson title in `src/lib/courses/lesson-labs.ts`; render only that definition so reordered lessons cannot inherit unrelated experiments.
- Keep student course progression immutable to authenticated clients: revoke direct UPDATE on `course_enrollments` and allow progression writes only through the server-authenticated `record_quiz_result` path executed by `service_role`; restrict self-enrollment inserts to the baseline `current_lesson = 1` and `progress_percent = 0`.
