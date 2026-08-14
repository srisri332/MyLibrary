# My Book Library

A lightweight personal home library app for cataloging physical books. It uses Next.js App Router, React 19, strict TypeScript, TailwindCSS, local shadcn-style UI primitives, TanStack Query, Zustand, Supabase, and the OpenLibrary API.

## Run locally

```powershell
pnpm install
pnpm dev
```

Copy `.env.example` to `.env.local`. The defaults point at a local Supabase instance (`http://127.0.0.1:54321`).

If Supabase is not configured, the app uses a small local browser fallback so the UI remains usable during setup.

## Supabase

Start local Supabase and apply migrations:

```powershell
supabase start
supabase db reset
```

This creates the `books` table and a public `book-covers` storage bucket (see `supabase/migrations/`). Uploaded cover images go to storage; OpenLibrary covers are stored as `cover_url`.

For hosted Supabase, set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from your project dashboard. For server-side operations, also set `SUPABASE_SERVICE_ROLE_KEY` (keep this secret).

Suggested free deployment:

- Frontend: Vercel, Netlify, Cloudflare Pages, or Render static web service.
- Backend: Supabase free tier.

## Scripts

```powershell
pnpm dev
pnpm build
pnpm typecheck
```
