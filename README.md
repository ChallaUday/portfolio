# Personal Portfolio & Admin CMS (React.js + Node.js)

A full-stack, production-ready personal portfolio with a secure `/admin` CMS where you can edit every piece of content, reorder items with drag-and-drop, toggle visibility, upload photos/resume/certificates, write Markdown blog posts, customize theme & SEO, and manage contact messages without touching code.

Built with **two separate folders**:
- **`frontend/`** — React 19 + Vite + TypeScript + Tailwind CSS v4 + Framer Motion + TanStack Query + `@dnd-kit`
- **`backend/`** — Node.js + Express + TypeScript + Prisma ORM + SQLite (dev) / PostgreSQL (production) + JWT HTTP-only Cookies + Zod

> **No invented data:** All missing personal details use clearly marked `[PLACEHOLDER]` text. Sections without visible items automatically stay hidden on the public site until you add real entries in `/admin`.

---

## Quick Local Setup

### 1. Backend (`backend/`)
```powershell
cd backend
npm install
copy .env.example .env      # Already configured for local dev if present
npm run db:generate
npm run db:push
npm run db:seed
npm run dev                 # Starts API on http://localhost:5000
```

> **Windows PowerShell tip:** If `npm` is blocked by execution policy, use `npm.cmd` instead of `npm`.

### 2. Frontend (`frontend/`)
Open a second terminal:
```powershell
cd frontend
npm install
npm run dev                 # Starts React app on http://localhost:5173
```

Vite automatically proxies `/api` and `/uploads` to `http://localhost:5000` in development.

### 3. Sign in to the Admin Panel
- Open **`http://localhost:5173/admin`**
- Default seeded credentials (from `backend/.env`):
  - **Email:** `admin@portfolio.local`
  - **Password:** `ChangeMe123!`
- **Important:** Change `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, and `IP_HASH_SALT` before deploying to production.

---

## What You Can Edit in `/admin`
- **Dashboard:** Total visitors, resume downloads, unread messages, item counts, recent messages
- **Profile & Resume:** Name, initials (preloader), typing roles, hero tagline, button labels, Open-to-Work badge, About story, quick facts, animated counters, hero/about photos, resume PDF upload, GitHub username, contact info, map embed URL
- **Social Links:** Add, edit, delete, drag-and-drop reorder, show/hide
- **Skills:** Grouped cards with icons (no percentage bars), nested items, show/hide
- **Experience, Projects, Services, Education, Certifications, Achievements, Testimonials:** Full CRUD, drag-and-drop reorder, show/hide toggle, confirm-before-delete
- **Projects:** Filterable 3D-tilt cards + dedicated case-study page (`/projects/:slug`) with Problem, Solution, My Role, Screenshots, GitHub & Live Demo links
- **Blog Posts:** Custom Markdown editor with formatting toolbar, live preview, and Draft/Publish toggle (`/blog/:slug`)
- **Messages Inbox:** Read/unread toggle and delete
- **Theme & SEO:** Accent color picker + presets, heading/body font pairing, animations on/off toggle, page title, meta description, Open Graph share image

---

## Keyboard & Accessibility Features
- **`Ctrl+K` / `Cmd+K`** command menu to jump to any section, toggle dark/light theme, or open `/admin`
- Respects `prefers-reduced-motion` and the Admin Animations toggle
- Dark mode by default with Light mode toggle
- Desktop-only custom cursor & magnetic buttons
- Honeypot spam trap + rate limiting on the contact form

---

## Free-Tier Production Deployment Guide

### 1. Database (Neon or Supabase PostgreSQL — Free)
1. Create a free PostgreSQL database on [Neon](https://neon.tech) or [Supabase](https://supabase.com).
2. In `backend/prisma/schema.prisma`, change `provider = "sqlite"` to `provider = "postgresql"`.
3. Copy your PostgreSQL connection string into `DATABASE_URL`.
4. Run `npm run db:generate && npm run db:push && npm run db:seed` against production `DATABASE_URL`.

### 2. Backend (`backend/` on Render or Railway — Free)
1. Push your repo to GitHub.
2. Create a new **Web Service** pointing to the `backend` root directory.
3. Build command: `npm install && npm run db:generate && npm run build`
4. Start command: `npm start`
5. Set environment variables:
   - `NODE_ENV=production`
   - `PORT=5000`
   - `CLIENT_ORIGIN=https://your-frontend.vercel.app`
   - `DATABASE_URL=<your-postgres-url>`
   - `JWT_ACCESS_SECRET=<random-64-char-secret>`
   - `JWT_REFRESH_SECRET=<random-64-char-secret>`
   - `IP_HASH_SALT=<random-salt>`
   - `PUBLIC_API_URL=https://your-backend.onrender.com`
6. *(Recommended for persistent uploads on ephemeral hosts)* Swap `backend/src/services/storage.service.ts` to upload to **Cloudinary** or **Supabase Storage** free tier.

### 3. Frontend (`frontend/` on Vercel or Netlify — Free)
1. Import the same GitHub repo on [Vercel](https://vercel.com) or [Netlify](https://www.netlify.com).
2. Set **Root Directory** to `frontend`.
3. Build command: `npm run build` | Output directory: `dist`.
4. Add environment variable: `VITE_API_URL=https://your-backend.onrender.com`
5. Add a SPA rewrite rule so refreshing `/admin` or `/projects/:slug` serves `index.html`.
   - On Vercel, add `frontend/vercel.json`:
     ```json
     { "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
     ```
6. Redeploy and test your live site and `/admin` login!
