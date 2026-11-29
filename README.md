# Zohreh Amiri Sardari — Academic, Research & Business Analytics Portfolio

> **Live Portfolio:** [Deployment Pending — Vercel Production URL to be added upon deploy] <!-- LIVE_DEMO_URL -->

Production-ready personal academic portfolio, curriculum vitae, research showcase, and integrated Content Management System (CMS) built with **Next.js 14 (App Router)**, **React 18**, **TypeScript**, and **Tailwind CSS**.

---

## Tech Stack

- **Framework:** Next.js 14 (App Router) + React 18 + TypeScript
- **Styling:** Tailwind CSS (Deep Navy / Slate / Cyan academic editorial design system)
- **Authentication:** `bcryptjs` + HTTP-only JWT session cookies (`jsonwebtoken`)
- **Persistence:** Atomic JSON datastore (`data/db.json`) with automated backup rotation + Vercel serverless fallback and production PostgreSQL DDL (`database/schema.sql`)
- **SEO & Discovery:** JSON-LD structured data (`Person`, `ScholarlyArticle`, `BlogPosting`), dynamic `sitemap.xml`, `robots.txt`, and global `Ctrl+K` / `⌘K` search palette

---

## Local Development

### Prerequisites
- Node.js LTS (v20+)
- npm (v10+)

### Setup & Run
1. Copy `.env.example` to `.env.local` and configure your secrets (`JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_INITIAL_PASSWORD`).
2. Install dependencies and start development or production mode:
```bash
npm install
npm run build
npm start
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## 3. Administration & CMS Portal (`/admin`)

The website includes an intuitive CMS accessible via `/admin`, secured via environment variables configured in `.env.local` (or Vercel Environment Variables):

- **Portal Route:** `/admin`
- **Authentication:** Configure `ADMIN_EMAIL`, `ADMIN_INITIAL_PASSWORD`, and `JWT_SECRET` in your deployment environment (see `.env.example`).

### CMS Collections & Capabilities
1. **CMS Dashboard (`/admin`):** Live counts of published articles, peer-reviewed publications, portfolio projects, media assets, pending comments in moderation, and incoming contact inquiries.
2. **Biography & Identity (`/admin/bio`):** Edit full legal/academic name, academic status, doctoral GPA, comprehensive examination milestones, short bio, full narrative, and research philosophy.
3. **Academic & Education (`/admin/education`):** Manage degrees, universities, thesis titles, grants, GPA records, and national exam achievements.
4. **Professional Experience (`/admin/experience`):** Maintain chronological timeline of university teaching, analytical consulting, and AI data modeling.
5. **Publications & Citations (`/admin/publications`):** Manage journal articles, indexing classifications (JCR Q2, Scopus), citations count, DOI links, and BibTeX citations.
6. **Research Projects & Working Papers (`/admin/research-projects`):** Track ongoing papers (PRISMA systematic reviews, Fuzzy FUCOM models, EV big data analysis) and doctoral exploration themes.
7. **Applied Projects (`/admin/projects`):** Case studies with problem statements, analytical tools, workflow stages, and managerial implications.
8. **Skills & Competencies (`/admin/skills`):** Evidence-based skills architecture grouped by discipline and realistic proficiency levels.
9. **Blog & Thought Leadership (`/admin/blog`):** Rich Markdown editor, slug generator, reading time calculator, tags, categories, draft/publish controls.
10. **Comments Moderation (`/admin/comments`):** Pre-moderation queue to review incoming reader reflections, approve, reject, mark spam, or post author replies.
11. **Media Library (`/admin/media`):** Upload high-resolution research diagrams, videos, and PDFs directly to server-side persistent storage with alt-text and SEO captions.
12. **Inquiries Inbox (`/admin/inquiries`):** Review messages from academic peers, filter by category, and trigger direct email replies.
13. **Site Settings & SEO (`/admin/settings`):** Configure site headline, contact details, Google Scholar / ORCID / LinkedIn URLs, and default meta tags.

---

## 4. Website Information Architecture

| Section | Route | Description |
| :--- | :--- | :--- |
| **Home** | `/` | Hero section, professional biography summary, research interests, featured publications, recent blog articles, and call-to-action. |
| **About** | `/about` | Complete academic biography, research philosophy, and language fluencies. |
| **Academic Profile** | `/academic` | Doctoral program at Akdeniz University, Master's thesis with funded ISIPO grant, and national Ph.D. entrance milestone. |
| **Research** | `/research` | Working papers (AI in budgetary systems, EV replacement), doctoral research frontiers (Digital Twins, AI dependence risk), and analytical platforms. |
| **Publications** | `/publications` | Peer-reviewed articles (*Sustainability*, JCR Q2, Scopus), 100+ citation record, and one-click BibTeX copy. |
| **Projects** | `/projects` | Detailed case studies with analytical workflows and managerial implications. |
| **Experience** | `/experience` | Chronological interactive timeline of lecturing, TA, consulting, data analysis, and accounting. |
| **Skills & Expertise** | `/skills` | Categorized technical competencies and verified professional certifications. |
| **Blog & Insights** | `/blog` | Filterable thought leadership platform with live search, categories, and reading mode. |
| **Media Gallery** | `/gallery` | Responsive media gallery with full-screen lightbox modal for SEM frameworks and PRISMA workflows. |
| **CV / Resume** | `/cv` | Interactive academic CV view with immediate PDF download button. |
| **Contact** | `/contact` | Categorized collaboration form with server-side validation and anti-spam protection. |
| **Sitemap** | `/sitemap.xml` | Search-engine index of all public URLs. |
| **Robots** | `/robots.txt` | Crawler directives securing private admin routes. |

---

## 5. Database & Storage Architecture

### Persistent Data Store
- Located in `data/db.json` with **atomic file writing** (write to temp file then rename) to prevent corruption during concurrent requests.
- **Automated Backup Strategy:** Rotates and preserves historical snapshots under `data/backups/`.
- **PostgreSQL Ready:** When deploying to production with PostgreSQL (Neon, Supabase, Railway, AWS RDS), simply configure the `DATABASE_URL` environment variable.

### Media & Uploads Storage
- Files uploaded through the CMS are persisted directly to `public/uploads/` with sanitized unique filenames.
- Metadata (MIME type, file size, alt text, album classification) is linked and stored in the database.

---

## 6. Security & Ethics Compliance

1. **Authentication:** Password hashing via `bcryptjs` and session tokens stored in HTTP-Only, SameSite cookies.
2. **Comment Moderation:** No anonymous or unmoderated comments appear publicly.
3. **Anti-Spam:** Hidden honeypot fields on all forms silently block automated bot submissions.
4. **Data Verification:** All academic milestones, GPAs, grants, and citations strictly reflect confirmed CV records without fabrication.
