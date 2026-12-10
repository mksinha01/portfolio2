# Manoj Kumar Sinha — Portfolio

Personal portfolio for **Manoj Kumar Sinha** — Voice AI Agents & Computer Vision Systems (`B.Tech (Hons.) CSE — Data Science, UTD CSVTU Bhilai` · `IIT Ropar Summership 2026` · `President, Nextronix Robotics Club`).

---

## 1. Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Run checks before deploying:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

---

## 2. Replacing Resume PDF & Real Project Screenshots

- **Resume PDF**: Replace `public/MKSINHA_RESUME.pdf` (referenced in `src/data/profile.ts`).
- **Project Images**: Replace the concept visuals in `public/images/projects/` with real screenshots, hardware photos, or short demo clips and update `imagePath` / `demoUrl` in `src/data/projects.ts`.

---

## 3. Persistent Visitor Counter & Contact Form on Vercel

### Visitor Counter (`/api/visitors`)
- Locally, visitor counts persist in `.visitor-count.json` (git-ignored).
- On Vercel serverless, connect an **Upstash Redis** database (or Vercel Marketplace Redis) and set these environment variables in **Vercel → Project Settings → Environment Variables**:
  ```bash
  UPSTASH_REDIS_REST_URL=https://your-instance.upstash.io
  UPSTASH_REDIS_REST_TOKEN=your-token
  ```

### Contact Form
By default, the validated contact form uses a `mailto:` fallback to `mksinha77756@gmail.com`. To enable silent submissions, set:
```bash
NEXT_PUBLIC_CONTACT_ENDPOINT=https://formspree.io/f/your-form-id
```

---

## 4. Custom Domain (`manojsinha.cv`) & Vercel Deployment

1. Push to GitHub (`github.com/mksinha01`) and import in Vercel.
2. In **Vercel → Project Settings → Domains**, add `manojsinha.cv` and point your DNS `A` / `CNAME` records directly to Vercel (avoid masked URL forwarding so Open Graph previews from `src/app/opengraph-image.tsx` render properly on LinkedIn and WhatsApp).
