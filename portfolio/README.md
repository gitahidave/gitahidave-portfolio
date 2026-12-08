# Portfolio frontend

## Deploy to Vercel

1. Import the repository into Vercel.
2. Set **Root Directory** to `portfolio`.
3. Use the Vite defaults: build command `npm run build` and output directory `dist`.
4. The production API URL is set in `.env.production` to `https://gitahidave-portfolio.onrender.com/api`. If setting `VITE_API_URL` in Vercel, use the same value and redeploy after changing it.
5. Deploy or redeploy the project after committing the changes. If you override `VITE_API_URL` in Vercel, redeploy after changing it.

The Express API in `../server` runs separately on Render. In the Render service's environment settings, set `CLIENT_URL` to the frontend's Vercel origin so the browser can access the API. For Vercel preview deployments, configure `CLIENT_URL` for the preview origin too, or use a stable custom domain.

For local frontend development against a local API, set the API's `CLIENT_URL` to `http://localhost:5173`. To allow both local and production origins on a local API, separate them with commas. Restart the API after changing this setting.

`VITE_API_URL` is bundled into the frontend and is not a place for secrets. Keep `ADMIN_SECRET` configured only on the API server.

The Vercel rewrite serves the app entry point for frontend routes, including `/admin`, when opened or refreshed directly.

## Local development

Install dependencies and run the Vite development server:

```sh
npm install
npm run dev
```

The API defaults to `http://localhost:5000/api` in the frontend. Start the server separately for API-backed features.
