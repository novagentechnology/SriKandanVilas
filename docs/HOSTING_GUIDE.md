# Sri Kandan Villas — Hosting & Shop PC Setup Guide

Everything lives cleanly in **one Git repository** with three separated parts:

```text
SriKandanVilas/
├── client/   -> Public Customer Website (Deploy on Vercel + .com domain)
├── admin/    -> Shop PC POS & Admin Portal (Run locally on Shop PC — no domain needed)
└── worker/   -> Cloudflare Worker API (Shared cached backend for 1,000+ users)
```

---

## Why Admin Changes Automatically Update the Customer `.com` Site
Even though `client/` is hosted on Vercel (`.com` domain) and `admin/` runs locally on the Shop PC:
1. **Shop PC (`admin/admin.html`)** edits dishes in **Google Sheets (SheetDB)** and calls `POST /api/cache/purge` on the Worker.
2. **Customer `.com` Site (`client/`)** fetches Menu & Reviews from the **Cloudflare Worker** (`/api/public/menu`, `/api/public/reviews`), which caches responses at Cloudflare's Edge for 60 seconds so **1,000+ concurrent visitors** don't hit SheetDB rate limits.
3. Customer Reviews & Loyalty signups on the `.com` site go through the Worker back into Google Sheets and show up in the Shop PC Admin.

---

## 1. Deploy Cloudflare Worker (Shared Backend)
1. Update `ALLOWED_ORIGINS` in `worker/wrangler.jsonc` with your new `.com` domain (keep `http://localhost:8080,http://127.0.0.1:8080` for the Shop PC):
   ```jsonc
   "ALLOWED_ORIGINS": "https://yourdomain.com,https://www.yourdomain.com,http://localhost:8080,http://127.0.0.1:8080"
   ```
2. Deploy:
   ```powershell
   cd worker
   npx wrangler secret put SHEETDB_API_URL
   npx wrangler deploy
   ```

---

## 2. Host Customer Site on Vercel + `.com` Domain
1. Push this repo to GitHub.
2. In **Vercel** -> **Add New Project** -> select this GitHub repo:
   - Set **Root Directory** to `client` (recommended), OR leave it at root (root `vercel.json` is already configured with `"outputDirectory": "client"`).
   - Deploy (zero build step needed; `admin/` is **never** exposed to public visitors).
3. In Vercel Project **Settings -> Domains**, add your `.com` domain (`yourdomain.com` & `www.yourdomain.com`) and point DNS records at your domain registrar as instructed by Vercel.

> **Note on Vercel Free (Hobby) vs Cloudflare Pages Free:**
> Vercel's Hobby plan works technically with custom `.com` domains and CDN traffic, though Vercel's terms restrict Hobby to non-commercial use. **Cloudflare Pages** also deploys the exact same `client/` folder for free with unlimited bandwidth and no commercial restriction.

---

## 3. Cross-Platform Web-Based POS (`admin/` — Windows, macOS, Linux, iPad & Android)
The `admin/` folder is a **Cross-Platform Web-Based POS PWA** (`admin/manifest.json` + `admin/sw.js`) with offline menu fallback, keyboard shortcuts (`/` search, `F8` print preview), and daily CSV sales export:

1. (Optional) Update the `View Live Site` link in both `client/menu.js` and `admin/menu.js` to your `.com` domain:
   ```powershell
   node scripts/sync-shared.js --site-url=https://yourdomain.com
   ```
2. **Windows Shop PC:** Copy `admin/` to the PC (e.g., `C:\SriKandanVilasPOS\`), double-click **`INSTALL-DESKTOP-SHORTCUT.bat`** once, then use the **Sri Kandan Villas POS** Desktop icon (or **`START-ADMIN.bat`**).
3. **macOS / Linux:** Run `chmod +x start-pos.sh && ./start-pos.sh` (or `node pos-server.mjs --lan`).
4. **iPad / Android Counter Tablets:** Start the shop PC server with `--lan` (`node pos-server.mjs --lan`), open `http://<shop-pc-ip>:8080/admin.html` on the tablet over the same Wi-Fi, and tap **Install POS App / Add to Home Screen** (or host `admin/` privately with `admin/vercel.json` / Cloudflare Access).
