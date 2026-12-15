# Ayuob Adan Abdi — 3D Animated Personal Portfolio & Admin Dashboard

A production-ready 3D personal portfolio and full-stack Content Management Admin Dashboard crafted for **Ayuob Adan Abdi** (*Software Developer · AI/ML Enthusiast · Researcher · Founder of JSOM TECH*).

## Tech Stack

- **Astro 5 (SSR + Server Endpoints)** with `@astrojs/vercel` for seamless Vercel deployment
- **React 19** (`@astrojs/react`) for interactive 3D canvases, animations, contact form, and Admin CMS
- **Three.js + Framer Motion** for interactive WebGL 3D Neural Observatory, 3D Research Lab (Somali TTS Acoustics, Climate Topology, Cortical Lattice), 3D tilt cards, and scroll choreography
- **Node.js** powering RESTful server API routes (`src/pages/api/**`), HMAC-signed HttpOnly session auth, and serverless functions on Vercel
- **Supabase (PostgreSQL + Auth + Storage)** with full schema, seed data, Row Level Security (RLS), and automatic local dev fallback
- **Bootstrap 5 + Bootstrap Icons + Tailwind CSS v4** cleanly isolated per layout (`BaseLayout.astro` + `portfolio.css` for the Tailwind 3D portfolio; `AdminLayout.astro` + `admin.css` for the Bootstrap 5 Admin Dashboard) with zero CSS conflicts

---

## Quick Start (Local Development)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables (optional for initial preview):**
   ```bash
   cp .env.example .env
   ```
   > **Note:** The app works immediately even without Supabase credentials using a local Node.js JSON fallback (`data/local-portfolio.json`). In local preview mode (when Supabase and `ADMIN_PASSWORD` are unset), you can sign into `/admin/login` using the preview credentials shown on the login screen (`ayoubadamupdy@gmail.com` / `AyuobAdmin2026!`).

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   - **Public 3D Portfolio:** `http://localhost:4321`
   - **Admin Dashboard:** `http://localhost:4321/admin`
   - **API Health Check:** `http://localhost:4321/api/health`

---

## Setting Up Supabase (PostgreSQL + Auth + Media Storage)

1. Create a free project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** in your Supabase Dashboard and execute:
   - First: [`supabase/schema.sql`](supabase/schema.sql) (creates all 10 tables, Row Level Security policies, and the `portfolio-media` public storage bucket).
   - Second: [`supabase/seed.sql`](supabase/seed.sql) (populates your complete master profile, CaawiyeAI, Climate AI, JETIR publication, E-MADAARIS, Keydso Maanta, JSOM TECH, IndabaX/DLI achievements, skills, and research interests).
3. Open **Authentication → Users** in Supabase and add your Admin account (e.g., `ayoubadamupdy@gmail.com` + strong password).
4. Copy your project keys from **Project Settings → API** into `.env` (locally) and Vercel Environment Variables (in production):
   - `SUPABASE_URL` (and `PUBLIC_SUPABASE_URL`)
   - `SUPABASE_PUBLISHABLE_KEY` (and `PUBLIC_SUPABASE_PUBLISHABLE_KEY`) — legacy `PUBLIC_SUPABASE_ANON_KEY` also supported
   - `SUPABASE_SECRET_KEY` — legacy `SUPABASE_SERVICE_ROLE_KEY` also supported
   - `SESSION_SECRET` (random 32+ character string)
   - Optional: `ADMIN_EMAIL` & `ADMIN_PASSWORD` (works alongside Supabase Auth)

---

## Deploying to Vercel

1. Push this workspace to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel automatically detects **Astro** (`vercel.json` + `@astrojs/vercel`).
4. Add the environment variables from `.env.example` in **Project Settings → Environment Variables**.
5. Click **Deploy**. Your public 3D portfolio and `/admin` dashboard will go live immediately with SSR and Node.js Serverless API routes!

---

## Admin Dashboard Capabilities (`/admin`)

- **Overview & Diagnostics:** Live KPI metrics, unread inquiries, Node.js runtime & Supabase connection status, and 1-click JSON backup export.
- **Profile & Bio:** Edit identity, short/extended bio, career vision, verified links (plus optional LinkedIn/X), avatar upload, and CV PDF upload.
- **Projects Manager:** Full CRUD with accurate status badges (`Deployed`, `Prototype`, `Published Research`, `In Development`, `Concept`), cover image uploads, featured toggling, GitHub/Live/Hugging Face/Dataset links.
- **Publications Manager:** Add verified DOI, volume/issue, co-authors, and official JETIR URL whenever ready.
- **Experience, Education, Achievements, Skills, Research Interests & JSOM TECH Spotlight:** Complete CRUD management across every section.
- **Messages Inbox:** Receive visitor inquiries from the contact form, toggle Read/Unread, reply via email, or delete.
