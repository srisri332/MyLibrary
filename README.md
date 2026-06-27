# My Book Library

A lightweight personal home library app for cataloging physical books. It uses Next.js App Router, React 19, strict TypeScript, TailwindCSS, local shadcn-style UI primitives, TanStack Query, Zustand, PocketBase, and the OpenLibrary API.

## Run locally

```powershell
pnpm install
pnpm dev
```

Copy `.env.example` to `.env.local` and point `NEXT_PUBLIC_POCKETBASE_URL` at your PocketBase server.

If PocketBase is not configured, the app uses a small local browser fallback so the UI remains usable during setup.

## PocketBase

Create a `books` collection using the schema in `pocketbase/books.schema.json`. File uploads use the `cover` field. OpenLibrary covers are stored as `cover_url`.

Suggested free deployment:

- Frontend: Vercel, Netlify, Cloudflare Pages, or Render static web service.
- PocketBase: Fly.io, Render, Railway, or a small VPS with persistent disk.

## Scripts

```powershell
pnpm dev
pnpm build
pnpm typecheck
```
