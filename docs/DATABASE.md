# Database Plan

This is the Phase 1 database contract for the Supabase implementation. The SQL
starter files live in `supabase/schema.sql` and `supabase/seed.sql`.

## Tables

### `jobs`

Stores every role HR can manage.

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `text` | Primary key. Uses role slugs such as `investment-analyst`. |
| `title` | `text` | Public job title. |
| `department` | `text` | Team or department name. |
| `location` | `text` | Example: `Dubai, UAE` or `Riyadh, KSA`. |
| `type` | `text` | Example: `Full-time`, `Part-time`, `Contract`. |
| `short_description` | `text` | Card summary on the careers page. |
| `full_description` | `text` | Main role overview in the job details modal/page. |
| `responsibilities` | `text[]` | Bullet list shown to candidates. |
| `requirements` | `text[]` | Bullet list shown to candidates. |
| `benefits` | `text[]` | Bullet list shown to candidates. |
| `status` | `job_status` | `draft`, `published`, or `unpublished`. |
| `created_at` | `timestamptz` | Created timestamp. |
| `updated_at` | `timestamptz` | Updated timestamp. |

Job status meanings:

- `draft`: saved in admin, not visible publicly.
- `published`: visible on the public careers page.
- `unpublished`: hidden from the public careers page, restorable by HR.

### `applications`

Stores candidate submissions.

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` | Primary key. |
| `job_id` | `text` | Role ID at time of application. |
| `job_title` | `text` | Snapshot of the role title at time of application. |
| `full_name` | `text` | Candidate full name. |
| `email` | `text` | Candidate email. |
| `phone` | `text` | Candidate phone number. |
| `linkedin_url` | `text` | Optional LinkedIn URL. |
| `portfolio_url` | `text` | Optional portfolio URL. |
| `cover_letter` | `text` | Optional cover letter. |
| `cv_file_name` | `text` | Original uploaded CV file name. |
| `cv_file_path` | `text` | Private Supabase Storage path, added when storage is implemented. |
| `status` | `application_status` | Candidate review status. |
| `submitted_at` | `timestamptz` | Submission timestamp. |

Application status meanings:

- `new`: newly submitted and not reviewed.
- `reviewing`: HR is reviewing.
- `shortlisted`: candidate is a strong fit.
- `interview`: candidate is in interview process.
- `rejected`: candidate will not move forward.

## Storage

CV files should use a private Supabase Storage bucket:

- Bucket name: `candidate-cvs`
- Public access: disabled
- Admin access: signed URLs only
- Accepted file types: PDF, DOC, DOCX

## Row Level Security

Phase 2/3 policies should enforce:

- Anonymous users can read only `published` jobs.
- Anonymous users can insert applications.
- Anonymous users cannot read applications.
- Admin users can manage jobs.
- Admin users can read and update applications.
- CV files are private and available only through signed URLs.
