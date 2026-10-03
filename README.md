# Sri Kandan Villas - Official Website

Stunning, fully responsive, production-ready website for **Sri Kandan Villas Vegetarian & Non-Vegetarian Hotel**, located at **532 Galle Rd, Katubedda, Moratuwa 10400, Colombo**.

---

## 🛠️ Tech Stack & Architecture

- **Frontend:** Pure HTML5, Tailwind CSS (via CDN), and Vanilla JavaScript
- **Menu Data Source:** Structured in `menu.js` (with optional Google Sheets / SheetDB API support)
- **Deployment:** Zero-build static files — ready for instant deployment on Netlify, Vercel, or GitHub Pages.

---

## 📁 Project Structure

```text
├── index.html       # Main single-page application (Semantic HTML5 + Tailwind CDN)
├── manifest.json    # Progressive Web App (PWA) manifest configuration
├── sw.js            # Service Worker with offline caching & stale-while-revalidate
├── menu.js          # Menu data (62 authentic dishes, categories, restaurant info)
├── app.js           # Client logic (Real-time search, filters, lightbox, PWA install prompt)
├── images/          # Food photography, authentic menu logo & PWA app icons (192, 512, maskable)
├── favicon.ico      # Root favicon for browsers & web apps
├── netlify.toml     # Netlify static configuration
└── README.md        # Documentation
```

---

## 🚀 How to Run Locally

You can open `index.html` directly in your browser:
```bash
# Double click index.html or open with your browser

# Or run with Python:
python -m http.server 8080

# Or run with npx:
npx serve .
```
Visit: `http://localhost:8080/index.html`

---

## 🍽️ Features

1. **Heritage Café Aesthetic:** Warm ivory (`#F8F5E8`), espresso brown (`#3B2A20`), golden yellow (`#E5B82E`), and banana-leaf green (`#607A35`).
2. **Dynamic 62-Item Menu:** Filter by categories (Breads, Meals, Non-Veg Dosas, Curries, Fried Rice, Koththu, Beverages).
3. **Real-Time Search:** Search dishes by English name, Tamil name, or description.
4. **Dietary Filter:** Instant toggles for All, Pure Veg, and Non-Veg.
5. **WhatsApp Ordering:**
   - Single-click direct order buttons on every dish card.
   - Interactive Multi-Item Order Bag ("My Order") that formats full itemized receipts for WhatsApp with total in LKR.
6. **Live Open/Closed Status:** Automatically computes Sri Lanka time (6:00 AM – 10:00 PM).
7. **SEO Ready:** OpenGraph metadata and Google Restaurant JSON-LD schema.
