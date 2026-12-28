# OBRC — Open BioMedical Research Circle

Institutional research repository and collaboration platform.

## Current website foundation
- Next.js App Router + TypeScript
- Responsive institutional website with a restrained emerald, ivory and academic-gold visual system
- Public pages: Home, About, Research Repository, Projects, Membership, Learning Centre, News, Contact and Submit Research
- Mobile navigation and shared header/footer
- Clear distinction between repository deposits, journal publications and peer review

## Product decisions
- Free initial deployment on Vercel (`*.vercel.app`)
- Research submission eligibility: OBRC members and external researchers
- Repository scope: eligible biomedical, health and related life-sciences scholarly outputs
- Public access to approved records
- Initial model: repository, not a journal

## Local development
1. Install Node.js 20 or later.
2. Clone this repository.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open `http://localhost:3000`.

## Deployment
Import this GitHub repository into Vercel and use the Next.js preset. No environment variables are required for the current static institutional pages. Supabase will be connected in the next implementation phase for authentication, submissions, records and secure file storage.

## Important integrity statement
OBRC repository inclusion does not itself mean a work has been peer-reviewed, published by a journal, accredited, or approved by a research ethics committee. Each record must accurately identify its status and sharing permissions.

## Development status
The public institutional website foundation is in place. The searchable live repository, researcher accounts, submission workflow, project management and admin dashboard remain planned implementation stages.
