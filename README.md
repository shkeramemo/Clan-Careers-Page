# Clan Investment Careers

A Next.js careers website prepared for `https://jobs.claninvestment.com` and
future deployment on Vercel.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- ESLint
- Supabase-ready API and schema

## Project Structure

```text
src/
  app/              App Router routes, metadata, sitemap, and robots
  components/       Reusable layout, UI, and careers components
  data/             Typed placeholder job, values, and benefits data
  lib/              Site-wide configuration
  types/            Shared TypeScript types
docs/               Project planning and implementation notes
supabase/           Starter database schema for the cloud backend
public/             Static assets
```

## Getting Started

Install dependencies and run the development server:

```bash
npm run dev
```

Open [http://localhost:3500](http://localhost:3500) with your browser to see the result.

Start by editing the role data in `src/data/jobs.ts` and shared site settings in
`src/lib/site.ts`.

## Deployment

Deploy the repository to Vercel and add `jobs.claninvestment.com` as the
production domain. The app metadata, sitemap, and robots route are already
configured for that host.

## Supabase

Copy `.env.example` to `.env.local` for local development and add the same
values in Vercel project environment variables:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

The application form posts to `src/app/api/applications/route.ts`, which inserts
sanitized application records into the `applications` table. A starter
schema and insert-only RLS policy are available in `supabase/schema.sql`.
Initial role seed data is available in `supabase/seed.sql`.

CV upload is still metadata-only. The selected file name is saved with the
application record, and the storage upload hook is marked in the form component
for a later Supabase Storage, Vercel Blob, or S3 integration.

See `docs/FOUNDATION.md` for the Phase 1 foundation decisions and
`docs/DATABASE.md` for the planned Supabase tables.

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```
Push test