# Yugantar Technologies — Official Website & Admin Platform

Redesigned full-stack digital agency, software development, and IT training website built with **React + TypeScript + Tailwind CSS + Express + persistent SQLite (`node:sqlite`)**.

## Key Features
- **Public Website**: Editorial deep-navy & crisp-white design system inspired by modern agency standards (zero fake stats, zero fake testimonials, zero fake clients, zero Email Marketing).
- **12 Dedicated Service Pages** (`/services/:slug`) with SEO metadata, features, benefits, FAQs, and live backend inquiry forms.
- **Courses & Internship Programs** (`/courses`, `/courses/:slug`, `/internship`) with structured online application and inquiry capture saved directly to the database.
- **Blog / Insights** (`/blog`, `/blog/:slug`) with CMS management.
- **Complete Admin Panel** (`/admin`): Dashboard (live DB counts), Inquiry Management (search, filters, follow-up dates, notes, status pipeline, CSV export), Services CRUD, Courses CRUD, Internship Applications & Domains, Clients CRUD (logo uploads for Bright Start Foundation Center & EuroKids Preschool), Blog CRUD, Website Content CMS (Hero, Intro, About, Contact, Footer, Socials, FAQs, Projects, Testimonials, Legal, Analytics/GSC), SEO Manager, and RBAC Admin Users.
- **SEO & Performance**: Dynamic `/sitemap.xml`, `/robots.txt`, server-side meta/OG/canonical injection for SPA routes, JSON-LD LocalBusiness/Service/Course schema, lazy loading, and GA4/GTM conversion tracking hooks.

## Local Development
```bash
npm install
cp .env.example .env   # Already created locally
npm run dev
```
- Frontend dev server: `http://localhost:5173`
- Backend API server: `http://localhost:5000`
- Admin Panel: `http://localhost:5173/admin`

## Default Admin Login (Change Immediately!)
- Email: `admin@yugantartechnologies.com` (configurable via `ADMIN_EMAIL`)
- Password: `Yugantar@Admin2026` (from local `.env` / `ADMIN_PASSWORD`)

## Production Build & Render Deployment
Included `render.yaml` and `.node-version` (`24`). Attach a Persistent Disk mounted at `/data` on Render so SQLite (`DB_PATH=/data/yugantar.db`) and uploaded media (`UPLOAD_DIR=/data/uploads`) persist across redeploys.

```bash
npm run build
npm start
```

## Notes on Client-Supplied Assets & Unverified Data
- **Bright Start Foundation Center** (`An Udhgamverse Preschool`, 2 branches) and **EuroKids Preschool** (1 branch) are seeded without fabricated logos or branch locations. Upload the original client-supplied logos in **Admin Panel → Clients**.
- **Testimonials** and **Selected Projects** start empty and stay hidden on the homepage until genuine entries are added and published via the Admin Panel.
- **Course Fees** are left blank until verified figures are entered inside **Admin Panel → Courses**.
