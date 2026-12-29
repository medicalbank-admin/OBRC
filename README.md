# OBRC — Open BioMedical Research Circle

Institutional research repository and collaboration platform.

## Production architecture
- Next.js App Router + TypeScript, deployed on Vercel.
- Supabase PostgreSQL for structured records and submissions.
- Supabase Auth and private Supabase Storage for secure workflows.
- GitHub Pages is a visual-only preview; production APIs run on Vercel.

## Manuscript submission setup
The public manuscript intake endpoint requires the existing Supabase project already used by the Muhammad Yaseen Shahid author website. It adds only the OBRC-specific `manuscript_submissions` table and the private `obrc-manuscripts` storage bucket; it does not replace or modify the author website's existing tables or buckets.

### 1. Apply the additive migration
In the existing Supabase project, open **SQL Editor** and run the contents of:

`supabase/migrations/202612290001_manuscript_intake.sql`

This creates the OBRC-specific submissions table and private file bucket. Do not run it in a new project. The migration does not add public read or upload permissions.

### 2. Configure the OBRC Vercel project
In Vercel → OBRC project → Settings → Environment Variables, add these server-side variables for Production (and Preview if needed):

- `SUPABASE_URL` — same project URL used by the author website.
- `SUPABASE_SERVICE_ROLE_KEY` — same service-role secret used by the author website.

Use the values already stored in the author website's Vercel environment settings. Do not paste secrets into GitHub, commit them, or add a `NEXT_PUBLIC_` prefix. The service-role key is read only by the server API route and must never be exposed to client-side code.

Save the variables and redeploy OBRC on Vercel.

### 3. Test before announcing submissions
Submit a test PDF or DOCX through `/submit-manuscript`. Confirm that:
- A unique `OBRC-MAN-YYYY-XXXXXXXX` reference is returned.
- One row appears in `public.manuscript_submissions` with status `received`.
- The file exists in the private `obrc-manuscripts` bucket under `incoming/`.
- Anonymous users cannot list, read, update or delete submissions or manuscript files.

A receipt means **Received — Pending Editorial Assessment**. It is not acceptance, peer review, or journal publication.

## Product and editorial integrity
- Public manuscript submissions are accepted for editorial assessment; submission does not guarantee acceptance or publication.
- Manuscripts and journal publications are separate record types. Only manuscripts completing OBRC's peer-review and editorial acceptance process may be classified as Journal Publications.
- Protocol registration is not yet open. Do not accept protocol registrations or issue OBRC protocol IDs until the actual workflow is launched.
- OBRC repository inclusion does not itself mean a work has been peer-reviewed, accredited, or approved by a research ethics committee.

## Local development
1. Install Node.js 20 or later.
2. Clone this repository.
3. Run `npm install`.
4. Add the two server-side Supabase variables to your local `.env.local` (never commit that file).
5. Run `npm run dev`.
6. Open `http://localhost:3000`.

## Deployment
Import this repository into Vercel and use the Next.js preset. The production deployment must use the full Next.js server runtime. GitHub Pages builds are static visual previews and do not include API routes.
