# Manoj Kumar Sinha — Personal AI & Robotics Portfolio

Personal engineering portfolio for **Manoj Kumar Sinha** — Generative AI Developer | AI Agents | Voice AI | Robotics (`B.Tech Honors, CSVTU UTD Bhilai` · `President, Nextronix Robotics Club`).

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

---

## 1. Local Development Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To run lint and a production build check:

```bash
npm run lint
npm run build
```

---

## 2. Replacing Your Resume PDF, Profile Photo & Project Images

### Replace the Resume PDF
A clean starter PDF generated from your verified profile details is located at:
- `public/Manoj_Kumar_Sinha_Resume.pdf`

To use your official latest resume:
1. Replace `public/Manoj_Kumar_Sinha_Resume.pdf` with your exported PDF (keep the same filename, or update `resumePdfUrl` and `resumeFileName` in `src/data/profile.ts`).
2. Confirm your latest reported CGPA (`7.86`) in `src/data/profile.ts` matches your official resume.

### Add Your Profile Photograph
1. Place your photograph at `public/images/profile.jpg` (or `.png` / `.webp`).
2. Open `src/data/profile.ts` and change:
   ```ts
   profileImage: "/images/profile.jpg",
   ```
   When `profileImage` is `null`, the portfolio renders a clean `MKS` geometric monogram emblem.

### Replace Project Schematic Visuals with Real Screenshots
Each project currently renders an original vector schematic clearly marked `Illustrative Schematic`.
To display a real screenshot or prototype photo:
1. Place your image under `public/images/projects/<slug>.png` (e.g. `public/images/projects/smart-goggles.png`).
2. Open `src/data/projects.ts` and set `imagePath: "/images/projects/<slug>.png"` on that project.
3. Add your real `githubUrl` and `demoUrl` strings in `src/data/projects.ts`.

---

## 3. Adding Projects, Skills & Achievements

All portfolio content lives in modular TypeScript data files under `src/data/`:
- `src/data/profile.ts` — Name, headline, bio, education, leadership badge, and contact links
- `src/data/skills.ts` — Skill categories and project cross-links
- `src/data/projects.ts` — Flagship and engineering projects, architecture steps, challenges, and links
- `src/data/experience.ts` — Nextronix Robotics Club timeline, events, and achievements

---

## 4. Connecting the Contact Form

By default, submitting the validated contact form uses a reliable `mailto:` fallback to `mksinha77756@gmail.com`.

To enable direct silent form submissions (e.g., via Formspree or your own API endpoint):
1. Create a `.env.local` file in the project root:
   ```bash
   NEXT_PUBLIC_CONTACT_ENDPOINT=https://formspree.io/f/your-form-id
   ```
2. Restart the dev server (`npm run dev`). The form will automatically POST JSON payloads (`{ name, email, subject, message }`) to your endpoint and fall back to `mailto:` if unreachable.

---

## 5. Deploying to Vercel

1. Push this repository to GitHub (`github.com/mksinha01`).
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default Next.js build settings (`npm run build`).
4. Optionally add `NEXT_PUBLIC_CONTACT_ENDPOINT` under **Project Settings → Environment Variables**.
5. Click **Deploy**.
