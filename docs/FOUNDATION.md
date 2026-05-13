# Phase 1 Foundation

This document locks the foundation decisions for moving Clan Investment Careers
from a local prototype to a Supabase-backed production app on Vercel.

## Current Scope

- Public careers homepage at `jobs.claninvestment.com`.
- Admin dashboard with:
  - Overview
  - Applications
  - Manage Roles
  - Next Steps
- Role management currently uses browser storage as a temporary prototype layer.
- Applications API is prepared for Supabase inserts, with CV storage still planned.

## Canonical Routes

- `/` public careers page
- `/admin` overview
- `/admin/applications` applicant review workspace
- `/admin/manage-roles` role management workspace
- `/admin/next-steps` implementation guidance

Legacy applicant-oriented route names should not be reintroduced for role
management.

## Environment Variables

Use these locally in `.env.local` and in Vercel project settings:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

`SUPABASE_SERVICE_ROLE_KEY` is server-only and should be added later only for
trusted API routes that need privileged admin operations.

## Data Model Decisions

Primary tables for Phase 2:

- `jobs`
- `applications`

The detailed column contract is documented in `docs/DATABASE.md`.

Job statuses:

- `draft`
- `published`
- `unpublished`

Application statuses:

- `new`
- `reviewing`
- `shortlisted`
- `interview`
- `rejected`

CV uploads will use a private Supabase Storage bucket later, with the database
storing `cv_file_path` and signed URLs generated for authorized admins.

## Security Baseline

Before sharing the admin dashboard with HR:

- Add Supabase Auth.
- Protect all `/admin` routes.
- Use Row Level Security on `jobs` and `applications`.
- Allow anonymous users to read only published jobs.
- Allow anonymous users to insert applications only.
- Keep CV files private.
- Generate signed CV download URLs for admins only.

## Phase 1 Completion Checklist

- Canonical route naming uses Manage Roles.
- Old applicant-oriented role management code path removed.
- Supabase env variable names are standardized.
- Starter Supabase schema defines `jobs` and `applications`.
- Detailed database plan is documented in `docs/DATABASE.md`.
- Initial published role seed data is prepared in `supabase/seed.sql`.
- README points to port `3500` and the new schema.
- App passes lint, production build, and admin QA.

## Next Phase

Phase 2 should create the Supabase project, run the schema, seed the initial
published jobs, and prepare Row Level Security policies for the database.
