# NEURA LMS roadmap

- [ ] Assign only topic-matched labs to all 42 lessons and verify student use.

- [ ] Phase 1: opt-in public certificate verification, QR codes, LinkedIn credentials and print/PDF export.
- [ ] Phase 2: persistent learner streaks, XP, four achievement badges and monthly activity calendar; verify with a learner.

- [x] Add modern card spotlights, tactile hover motion, cover light sweeps and accent shimmers across four designs, with touch and reduced-motion safeguards.

- [x] Lock the invited admin role against in-app changes and keep admin accounts out of student enrollment, lessons, grades, discussions, projects and certificates.

- [x] Separate admin pages from the student workspace, retain shared email login, and add a quick website sign-in with a course enrollment path; verified admin switching, student enrollment, denied admin reads, and mobile layout (11 tests passed).

- [x] Fix unreadable My grades and other button labels across portal designs; verified dashboard on desktop/phone, all four outline themes, and grades enrollment button.

- [x] Improve the student dashboard with lesson counts, grades, and a clear enrollment path (verified with a non-admin student).
- [x] Add in-lesson circuit, physics, and coding experiments with key-free automated lesson guidance (browser verified; all 43 tests passed).
- [x] Prepare and verify the Vercel client demo: all four public designs, five courses, email-only sign-in, password-reset screen and the latest separate admin console are live with no browser errors.
- [ ] Verify the signed-in Vercel student demo: enrolment, simulations, grades and AI tutor (no Vercel account or live student session is available here).
- [x] Verify a real password reset for neuraaiadmin@gmail.com end to end (owner confirmed reset password is working).
- [x] Check admin inbox delivery (owner confirmed the Vercel password-reset email flow works).

- [ ] Verify signup confirmation through a real student inbox (waiting for confirmation-link access).
- [x] Confirm email-only sign-in and Gemini updates are included in the current Vercel deployment (latest admin separation is also present).
- [ ] Verify a real AI tutor response on Vercel (deployment is current; waiting for a live student session).
- [x] Prefer Gemini 3.5 Flash when the account advertises it; retain catalog-based fallbacks (selection tests passed).
- [x] Keep student sign-in email/password only, add confirmation resend, and verify password recovery code and screens (8 tests passed; browser checked request screens and rejection without recovery session).

- [x] Discover available Gemini text models instead of relying on retired model names (live Vercel key remains outside this workspace).
- [x] Add student grades and scope student courses/results to the signed-in learner; verify without admin access.

- [x] Establish NEURA design tokens, logo/favicon, public website shell and page content.
- [x] Build the public homepage, public information pages and initial five-course catalogue preview.
- [x] Use Lovable Cloud only within its included free allowance; pause Cloud-dependent features if it runs out.
- [x] Keep stored learner data limited to learner details, registered courses and current course progress; stream lesson videos from YouTube links.
- [x] Use one ongoing conversation for each learner in the future AI Tutor; choose its storage before implementation.
- [x] Build student accounts, registered courses, current course progress and YouTube lesson viewing (5 courses, 42 lessons, quiz per lesson).
- [x] Add simulations to lessons using course-aware practice definitions (ideal DC series/parallel circuits, gravity/collision physics, runnable JavaScript, live HTML).
- [x] Keep the chosen public YouTube videos for lessons (owner confirmed).
- [x] Build administrator tools and secure role-based management.
- [x] Add remaining learning and administration routes, then verify the complete set and key flows.
- [x] Match the Platform page to the supplied reference and animate sections on scroll.
- [x] Rebuild the Platform, Solutions, Programs, Innovation and Research pages from the supplied designs.
- [x] Give signed-in learners a separate portal workspace without the public website menu and footer.
- [x] Coding playground (Python, JavaScript, HTML) in the portal.
- [x] Final project per course, checked before the certificate unlocks; certificate page with print/PDF.
- [x] Lesson chat: public discussion (reply, delete own, report) with AI check that warns on bad messages; private AI tutor per lesson kept in the browser.
- [x] Admin page where the owner reviews reported messages and keeps or removes them (admin: neuraaiadmin@gmail.com, becomes admin on sign-up).
- [x] Help page in the portal with an AI help bot.
- [x] Place the official NeuraAI photos, vision, mission and milestones on the Home and Innovation pages.
