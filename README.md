# Marc Gabriel Nizeyimana — Developer & Data Analyst Portfolio

A dual-division portfolio web application built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Three.js**, and **Motion**.

## Architecture

- **Landing Experience (`/`)**: Introduces Marc Gabriel Nizeyimana and presents two interactive 3D division portals (**Web Developer** and **Data Analyst**) without cluttering the landing view with project cards.
- **Web Developer Division (`?division=web`)**: Showcases web engineering projects (`SIG — Integrated Operational Management`, `SIG Care Auto`, `Personal Portfolio Website`, `Business Website Concept`) with technology filtering and search.
- **Data Analyst Division (`?division=data`)**: Showcases analytical portfolio concepts (`Sales Performance Analysis`, `Healthcare Data Analysis`, `Customer Churn Analysis`, `Financial Performance Analysis`) alongside the completed World Bank case study (`Mozambique Digital Connectivity & Economy, 2000–2024`).
- **Project Details Modal**: Displays project overview, business problem/objective, methodology, key features, tools, verified findings (when present), and live/GitHub links (or an honest "Project in development · Coming soon" state when links do not yet exist).
- **About & Contact Sections**: Includes Marc's headshot, Management Information Systems academic background, Data Annotator & IT Support experience, categorized skills, downloadable CV PDF, and a validated contact form.

## Adding, Editing & Uploading Projects

1. **In the Browser (Built-in Dashboard)**:
   - Click **Manage Projects** in the top navigation bar (or **Add Project** inside either division).
   - Fill out the project form, assign it to **Web Development** or **Data Analytics**, optionally upload a thumbnail or screenshots (`/api/upload`), and click **Save & Publish to Portfolio**.
   - Projects are persisted to `data/projects.json` and uploaded images are stored under `public/uploads/`.

2. **Editing Seed Data Directly**:
   - Default initial entries live in `lib/projects-seed.ts`. You can edit or extend them in code and click **Reset Samples** in the dashboard to reload defaults.

3. **Serverless Hosting Note (Vercel / Netlify / Cloud Functions)**:
   - Local disk writes (`data/projects.json` and `public/uploads/`) persist on Node.js servers with writable storage (such as Docker/Cloud Run/VPS).
   - If deploying to an ephemeral/read-only serverless host, replace `lib/storage.ts` with a database (e.g., PostgreSQL/Firestore) and `app/api/upload/route.ts` with cloud object storage (e.g., S3, Cloudinary, or Vercel Blob).

## Contact Form & Email Delivery

- Contact form submissions are validated client- and server-side (`POST /api/contact`) and logged to `data/inquiries.json`.
- To enable automatic outbound email delivery via **Resend**, set `RESEND_API_KEY` and `CONTACT_TO_EMAIL` in your environment variables (see `.env.example`).
- When `RESEND_API_KEY` is not set, the UI transparently informs the visitor and provides a pre-filled `mailto:` button to open their email client directly.

## Development & Deployment

```bash
npm install
npm run dev      # Start development server on port 3000
npm run build    # Create production build
npm run start    # Start production server
```
