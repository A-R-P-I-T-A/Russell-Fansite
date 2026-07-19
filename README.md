# George Russell Fan Club Website (GR63 Paddock)

A premium, production-ready full-stack web application dedicated to Formula 1 driver **George Russell**. Designed with the Mercedes-AMG Petronas branding aesthetics, featuring high-end micro-animations, a vertical timeline of career milestones, a family tribute, and live F1 statistics integration.

---

## ⚡ Tech Stack

### Frontend
- **React (Vite):** Next-gen fast development tooling and bundles.
- **Tailwind CSS:** Highly optimized modern grid layouts and theme variables.
- **Framer Motion:** High-end hardware-accelerated animations and page transitions.
- **React Router:** Decoupled single-page routing between paddock views and landing page.
- **Axios:** Client-side HTTP requests with robust error-handling.

### Backend
- **Node.js & Express.js:** ESM modules (`type: "module"`) for modern routing.
- **Jolpica-F1 API:** Integration with the drop-in replacement for the Ergast developer API.
- **Custom Memory Cache:** Caches statistical API requests for 10 minutes to prevent rate-limiting.
- **Robust Fallback Engine:** Instantly serves up-to-date, verified 2026 stats if the external API is rate-limited or offline.

---

## 📂 Project Structure

```text
George-Russell-Fansite/
├── package.json         # Root monorepo orchestration
├── README.md            # Installation & documentation
├── .gitignore
├── .env                 # Port & proxy configuration
├── client/
│   ├── package.json     # React application configurations
│   ├── index.html
│   ├── vite.config.js   # API Proxy rules
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── assets/
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Footer.jsx
│       │   ├── AnimatedButton.jsx
│       │   ├── TelemetryBackground.jsx
│       │   ├── ScrollProgressBar.jsx
│       │   ├── BackToTopButton.jsx
│       │   └── StatCounter.jsx
│       ├── pages/
│       │   ├── Landing.jsx
│       │   └── Dashboard.jsx
│       ├── sections/
│       │   ├── About.jsx
│       │   ├── Family.jsx
│       │   ├── Interests.jsx
│       │   ├── History.jsx
│       │   └── Gallery.jsx
│       ├── hooks/
│       │   └── useScrollSpy.js
│       ├── context/
│       │   └── F1DataContext.jsx
│       ├── services/
│       │   └── api.js
│       ├── utils/
│       │   └── date.js
│       └── styles/
│           └── index.css
└── server/
    ├── package.json     # Express API configurations
    ├── server.js        # Listener and crash handler
    ├── app.js           # Core App config (CORS & routes)
    ├── config/
    │   └── cache.js     # MemoryCache definition
    ├── controllers/
    │   └── statsController.js
    ├── routes/
    │   └── statsRoutes.js
    └── services/
        └── f1Service.js # Jolpica integration & 2026 fallback
```

---

## 🛠️ Installation & Setup

Ensure you have **Node.js** (v18+) installed.

### 1. Install All Dependencies
From the project root (`George-Russell-Fansite/`), run the following command to automatically install packages for the root, frontend, and backend:
```bash
npm run install:all
```

### 2. Configure Environment Variables
A global `.env` file is provided in the root directory:
```env
PORT=5000
NODE_ENV=development
VITE_API_URL=http://localhost:5000/api
```
*(No external API keys are required; Jolpica F1 is a free, open community API).*

---

## 🚀 Running the Application

### Running Both Frontend & Backend Concurrently
Start the Express server on port `5000` and the Vite React app on port `5173` simultaneously with:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🎨 Image Placeholders Guide
Since F1 driver photographs are copyrighted, the site includes custom-styled, color-coded placeholders that you can easily swap with real assets:
- **Hero Background:** `Hero Image Placeholder - SkyBlue` in `Landing.jsx`
- **About Portrait:** `About Image Placeholder - RoyalBlue` in `About.jsx`
- **Family Portrait:** `Family Image Placeholder - DarkGreen` in `Family.jsx`
- **Interests Cover:** `Interests Image Placeholder - Purple` in `Interests.jsx`
- **History Cover:** `History Image Placeholder - Navy` in `History.jsx`
- **Gallery Grid:** Placeholders in `Red`, `Emerald`, `Blue`, `Silver`, `Purple`, and `Orange` in `Gallery.jsx`
- **Memes Section:** Placeholders in `Yellow`, `Pink`, and `Lime` in `Gallery.jsx`

To replace any placeholder, search for the corresponding background container class or string inside the files in `client/src/sections/` and replace the custom placeholder `div` with an standard `<img>` tag.

---

## 🔮 Future Improvements
1. **Interactive Sim Racing Game:** Add a basic canvas-based track racing game where users can control Russell's W17.
2. **Audio Clips Integration:** Add radio transcript audio buttons showing George's famous radio messages ("Forecast is rain", "Blimey!").
3. **Database Integration:** Connect MongoDB to support fan message submissions, live guestbooks, or fan polls.
