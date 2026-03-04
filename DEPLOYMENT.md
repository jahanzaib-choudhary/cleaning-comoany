# SparkClean Services – Vercel Deployment Guide

This project is built with **Next.js 14 (App Router), TypeScript, and Tailwind CSS** and is ready to deploy on **Vercel’s free (Hobby) tier**.

## 1. Prerequisites

- GitHub account
- Vercel account (`https://vercel.com`)
- Node 18+ installed locally

## 2. Push the project to GitHub

From the project root (`/var/www/html/cleaning-company`):

```bash
git init
git add .
git commit -m "Initial SparkClean website"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

Replace `<your-username>` and `<your-repo-name>` with your actual GitHub values.

## 3. Create a new Vercel project

1. Go to **Vercel Dashboard** and click **"New Project"**.
2. Choose **"Import Git Repository"** and select your GitHub repo.
3. Vercel will auto-detect **Next.js**. Confirm the following:
   - **Framework**: Next.js
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
   - **Install Command**: `npm install` (default)
4. Click **"Deploy"**.

The `vercel.json` in the repo provides explicit defaults that match the above.

## 4. Configure environment variables (Vercel Dashboard)

In your Vercel project:

1. Go to **Settings → Environment Variables**.
2. Add the following (all can use the **Production + Preview + Development** scopes):

| Name                             | Example value / notes                                                       |
| -------------------------------- | ---------------------------------------------------------------------------- |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | `https://formspree.io/f/your-form-id` – from your Formspree dashboard       |
| `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL` | Optional. If set, you can use it instead of a hard-coded iframe URL.     |
| `NEXT_PUBLIC_BOOKING_WEBHOOK_URL` | Optional. For any future booking notification webhooks.                    |

If you later add server-side email/webhook logic, you can also add:

| Name              | Example value                          |
| ----------------- | -------------------------------------- |
| `RESEND_API_KEY`  | `re_123...` from Resend dashboard      |
| `EMAIL_FROM_ADDRESS` | `bookings@sparkcleanservices.com` |

Click **Save** and trigger a redeploy if needed.

## 5. Form handling on the free tier

The booking form is wired to submit **client-side** to Formspree:

- If `NEXT_PUBLIC_FORMSPREE_ENDPOINT` is set, the form will `POST` JSON to that URL.
- If it is not set, the form will simulate a short delay and still show a success message.
- No custom serverless API routes are required, keeping usage minimal for the Hobby tier.

To enable real email notifications:

1. Create a form in Formspree (free tier is usually enough for low traffic).
2. Copy the form endpoint URL (e.g. `https://formspree.io/f/abcd1234`).
3. Paste it into `NEXT_PUBLIC_FORMSPREE_ENDPOINT` in the Vercel environment variables.

## 6. SEO and performance configuration

Already set up:

- **App Router metadata** (`app/layout.tsx` and per-page metadata).
- **`app/robots.ts`** – generates a proper `robots.txt` with:
  - `Allow: /`
  - `Host` and `Sitemap` pointing at `https://www.example-cleaning-company.com`
- **`app/sitemap.ts`** – generates `sitemap.xml` with:
  - `/` and `/services` entries.
- **Next.js Image Optimization** – images use `next/image` and are allowed via:
  - `next.config.mjs` → `images.remotePatterns` for `images.unsplash.com`.
- **Vercel Analytics & Speed Insights** – enabled via:
  - `@vercel/analytics/react` and `@vercel/speed-insights/next` used in `app/layout.tsx`.

Before going live, update `metadataBase` and sitemap host to your real domain.

## 7. Custom domain (optional)

1. Purchase a domain (e.g. from Namecheap, Google Domains, etc.).
2. In Vercel, open your project → **Settings → Domains**.
3. Click **"Add"**, type your domain (e.g. `sparkcleanservices.com`), and follow Vercel’s DNS instructions:
   - Usually an `A` record pointing to Vercel or `CNAME` to `cname.vercel-dns.com`.
4. Once DNS has propagated, set this domain as the **primary** domain.
5. Update all references in `app/layout.tsx`, `app/robots.ts`, and `app/sitemap.ts` to use your custom domain.

## 8. Deployment checklist

Before first deploy:

- [ ] `npm install` and `npm run dev` pass locally.
- [ ] Booking form behaves correctly and shows loading state.
- [ ] Google Maps iframe shows correctly in the footer.
- [ ] No TypeScript or ESLint errors (`npm run lint`).

After connecting to Vercel:

- [ ] Production deploy succeeds with no build errors.
- [ ] `https://<your-project>.vercel.app/` loads the homepage.
- [ ] `/services` page works and loads images correctly.
- [ ] `https://<your-project>.vercel.app/robots.txt` returns expected rules.
- [ ] `https://<your-project>.vercel.app/sitemap.xml` lists the key URLs.
- [ ] 404 page (`/non-existent`) shows the custom friendly message.

Optional:

- [ ] Add your custom domain and update domain references.
- [ ] Verify Vercel Analytics and Speed Insights data in the Vercel dashboard.

Once these boxes are checked, your SparkClean site is production-ready on Vercel’s Hobby tier.

