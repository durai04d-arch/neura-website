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
2. Add environment variables: `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_SUPABASE_PROJECT_ID`, `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, plus `SUPABASE_SERVICE_ROLE_KEY` and `LOVABLE_API_KEY` for certificates, moderation and AI chat.
3. Add the Vercel domain to the auth redirect URLs.

## AI on Vercel

Add `GEMINI_API_KEY` (from aistudio.google.com) in Vercel → Settings → Environment Variables, then redeploy. When set, the tutor, help bot, moderation and project review use Gemini 2.5 Flash; without it they use the Lovable AI gateway.
