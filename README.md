# React Lab — assignments 01–13

One responsive React app that brings together the 13 React and Redux Toolkit assignment briefs. Use the sidebar to open each assignment. The project uses Vite, React Router, Redux Toolkit, Recharts, browser storage, and a JSON Server starter database.

## Run it on your Mac

Install Node.js first if `npm` is not available: <https://nodejs.org/>. Then open Terminal in this project folder and run:

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`). The JSON Server API is optional for the current blog demo; to start it in a second Terminal window, run `npm run api`. It serves `db.json` at `http://localhost:3001/blogs`.

## Optional API keys

Copy `.env.example` to `.env` and fill in keys for the two live lookup screens:

```env
VITE_OPENWEATHER_API_KEY=your_openweathermap_key
VITE_OMDB_API_KEY=your_omdb_key
```

Restart Vite after changing `.env`. These browser-based demo calls expose the key to the browser, so restrict the keys in their provider dashboards. The other pages work with local sample data without keys.

## Pages included

1. Portfolio page with navigation, about, education, skills, contact and responsive layout.
2. Student information cards with props and CGPA sorting.
3. Employee directory with add/edit/delete, search, department filter and local persistence.
4. Weather city search with loading and error handling (OpenWeatherMap key required).
5. Shopping cart with quantities, coupon and GST calculations.
6. Task manager with create, complete, filter and detail view.
7. Demo sign-in, password strength hint, remembered user and protected content state.
8. Expense tracker with summaries, category filtering, charts, local persistence and CSV download.
9. Blog CRUD with keyword search, 1,000-word limit, loading/empty/error messaging, browser fallback and JSON Server integration at `localhost:3001`.
10. Movie search, result pagination and favorites (OMDb key required).
11. Order dashboard with revenue/sales charts and status/category filters.
12. Redux Toolkit shop with async Fake Store API loading, offline fallback, normalized product entities, cart, coupon, simulated session, checkout and order history.
13. Redux Toolkit attendance roster with date/subject marks, duplicate updates, percentages, threshold alerts and CSV export.

Some assignment requirements use simulated demo data or browser storage to keep this single deployment usable. The README identifies API setup where a live external service is required.

## Build and deploy

Create a production build:

```bash
npm run build
```

Push this folder to GitHub, then import that repository in Vercel. Vercel should detect Vite; use `npm run build` and `dist` as the output folder. Add the `VITE_OPENWEATHER_API_KEY` and `VITE_OMDB_API_KEY` environment variables in Vercel if you want those integrations, then deploy. Vercel will redeploy when you push changes to the connected branch.

The `api` command starts JSON Server locally. A Vercel frontend deployment does not host this development API process; to use live blog API CRUD in production, deploy JSON Server to a separate API host and change the `localhost:3001` URL in the blog component to that host.
