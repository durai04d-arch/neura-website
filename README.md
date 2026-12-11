# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Deploying to Vercel
1. Import the repo in Vercel (settings come from `vercel.json`; build targets Vercel via `NITRO_PRESET=vercel`).
2. Add environment variables: `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, plus `SUPABASE_SERVICE_ROLE_KEY` for privileged writes and `GEMINI_API_KEY` for AI chat, moderation and project review. Keep private keys server-side.
3. Add the Vercel domain to the auth redirect URLs.

### Lesson quiz signing secret

The AI Fundamentals Lesson 1 quiz requires a separate high-entropy `QUIZ_ATTEMPT_SECRET`. Generate a value in a trusted local shell with `openssl rand -base64 32`, then add it to the hosting platform's server-side secret settings. Never commit the generated value, put it in a `VITE_` variable, or include it in logs. For a Cloudflare Workers deployment, use a Worker secret (for example, `wrangler secret put QUIZ_ATTEMPT_SECRET`) rather than a plain-text variable. The server fails closed if the secret is missing or too short.

Rotating this secret invalidates outstanding quiz attempts; learners must start a new attempt. Signed attempts expire after 15 minutes. Until persistent attempt consumption is added through an approved database change, a signed attempt can be replayed before expiry. Quiz progress and XP writes remain idempotent through the existing RPC; this is not strict one-time replay prevention.

## AI on Vercel

Add `GEMINI_API_KEY` (from aistudio.google.com) in Vercel → Settings → Environment Variables, then redeploy. When set, the tutor, help bot, moderation and project review discover text models available to the key and prefer Gemini 3.5 Flash when advertised. If unavailable, another advertised model is used. Without the key, they use the Lovable AI gateway on Lovable hosting.

## Email accounts on Vercel

- Sign-in uses email and password only. Signup requires the learner to open the confirmation email; the sign-in page can resend it.
- Forgot password sends a recovery link to `${window.location.origin}/reset-password`. Only an auth-confirmed recovery session enables a new password.
- In the external authentication project's URL settings, set the Site URL to `https://neuraaisolutions.vercel.app` and allow `https://neuraaisolutions.vercel.app/**` as a redirect. Configure email sending on that same external project; Lovable Cloud email settings do not configure Vercel's separate authentication project.
- After repository sync, check Vercel's deployment shows the latest commit and Ready. If automatic deployments are disabled, redeploy from Vercel. Test signup confirmation, a full reset followed by sign-in with the new password, and a tutor question using an enrolled student account. Never paste keys, recovery links, or session tokens in chat.
