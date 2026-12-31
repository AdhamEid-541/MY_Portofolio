# Adham Eid — Intelligent Systems Engineer Portfolio

A modern, dark-theme, multi-page personal portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, featuring a **password-protected self-service Admin Dashboard** (`/admin`) backed by **Neon Postgres** and **Vercel Blob** for zero-redeploy project management.

## Pages Included
- **`/` (Home)** — Hero with studio robotics imagery, availability badge, **Message Me** (WhatsApp) & **Download CV** CTAs, core capabilities grid, featured projects loaded live from the database, and testimonials/certifications highlights.
- **`/about` (About)** — Professional engineering bio, philosophy, technical stack matrix, and academic/experience timeline.
- **`/projects` (Projects)** — Filterable & searchable project gallery with category pills and media indicators.
- **`/projects/[slug]` (Project Detail)** — Multi-image gallery with full-screen keyboard lightbox, benchmark metrics, structured write-up, embedded YouTube/Vimeo/MP4 video, external links, tech stack tags, and downloadable PDF technical brief.
- **`/credentials` (Testimonials & Certifications)** — 3 placeholder testimonials and 5 placeholder certifications.
- **`/admin` (Self-Service Admin Dashboard)** — Password-protected CMS to add, edit, or delete projects, upload multiple images & PDFs, attach videos, and publish changes live without touching code.

## Quick Local Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

- **Local Admin URL:** `http://localhost:3000/admin`
- **Local Admin Password:** copy `.env.example` to `.env.local` and set your own `ADMIN_PASSWORD` (your chosen password for `/admin`) and `SESSION_SECRET` (a random 32+ character string) before signing in.
- Locally, edits persist to `.data/projects.json` and file uploads persist to `.data/uploads/` automatically (served via `/api/uploads/[filename]`).

## Deploy to Vercel (Step-by-Step, No Code Changes Needed)

1. Push this repository to GitHub (`.env.local` and `.data/` are already gitignored).
2. Import the repo into [Vercel](https://vercel.com/new) and click **Deploy**.
3. Open your new project in Vercel → **Storage** tab:
   - Create/connect a **Neon Postgres** database (automatically adds `DATABASE_URL`).
   - Create/connect **Vercel Blob** (automatically adds `BLOB_READ_WRITE_TOKEN`).
4. Open **Settings → Environment Variables** and add:
   - `ADMIN_PASSWORD` = your strong private password for `/admin`
   - `SESSION_SECRET` = any random 32+ character string
   - `NEXT_PUBLIC_SITE_URL` = your live Vercel domain (e.g. `https://adham-eid.vercel.app`)
5. Trigger one **Redeploy** from the Deployments tab.

That's it! On first load, the app automatically creates the Postgres `projects` table and seeds the 3 sample projects. From then on, every project added, edited, or deleted in `/admin` updates the live site instantly.

## Files to Personalize Later
- **CV PDF:** Replace `public/adham-eid-cv.pdf` with your real resume PDF (keep the same filename).
- **GitHub & LinkedIn links:** Replace the `"#"` placeholders in `src/data/site.ts` (`SITE.social`).
- **University name:** Update `[Add University Name]` in `src/data/site.ts`.
- **Testimonials & Certifications:** Edit `src/data/credentials.ts`.
- **Projects (Images, Videos, PDFs, Descriptions):** Manage directly from **`/admin`** in your browser!
