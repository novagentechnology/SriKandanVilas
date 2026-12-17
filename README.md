# Sri Kandan Villas

Official customer website, Shop PC POS/Admin portal, and Cloudflare Worker backend for **Sri Kandan Villas** (532 Galle Rd, Katubedda, Moratuwa 10400, Sri Lanka).

---

## 📁 Repository Structure (Single Repo, Separated Deployments)

```text
SriKandanVilas/
├── client/                  # Public customer website (deploy to Vercel / Cloudflare Pages + .com domain)
│   ├── index.html
│   ├── menu.html
│   ├── gallery.html
│   ├── menu.js              # Restaurant config & Worker/SheetDB endpoints
│   ├── js/                  # Client logic & MenuSource loader
│   ├── css/styles.css
│   ├── images/
│   ├── manifest.json & sw.js
│   └── vercel.json
├── admin/                   # Shop PC POS & Admin Portal (run locally on shop PC, no domain needed)
│   ├── admin.html
│   ├── START-ADMIN.bat      # Launches local POS server + standalone app window
│   ├── INSTALL-DESKTOP-SHORTCUT.bat
│   ├── server.ps1           # Zero-dependency Windows HTTP server (127.0.0.1:8080)
│   ├── js/sms/ & css/sms/
│   └── menu.js              # Synced from client/menu.js via scripts/sync-shared.js
├── worker/                  # Cloudflare Worker (Edge-cached /api/public/* + /api/sms/*)
├── scripts/                 # sync-shared.js, test-menu.js, validate.js
├── docs/HOSTING_GUIDE.md    # Step-by-step Vercel + .com + Shop PC setup
├── vercel.json              # Root Vercel config (publishes client/ only)
└── netlify.toml             # Root Netlify config (publishes client/ only)
```

---

## 🚀 Quick Commands

```powershell
# Keep shared files (menu.js, menu-source.js, images, favicon) synced between client/ and admin/
node scripts/sync-shared.js

# Run validation suite
node scripts/validate.js

# Run menu loader unit tests
node scripts/test-menu.js

# Run Cloudflare Worker unit tests
cd worker && npm test
```

See [docs/HOSTING_GUIDE.md](docs/HOSTING_GUIDE.md) for deployment instructions for Vercel (`.com` domain), Cloudflare Worker, and Shop PC installation.
