# Amanpulo frontend — cleaned GitHub-ready copy

This ZIP preserves the static website pages and does not include `.git` history. The original uploaded ZIP was left unchanged.

## Before deployment

1. In `public/amanpulo-api-config.js`, replace `https://YOUR-RENDER-SERVICE.onrender.com` with your actual Render backend origin (no `/api` suffix or trailing slash).
2. The captured map configuration had a Mapbox token flagged by GitHub. The live token has been removed and replaced with `MAPBOX_PUBLIC_TOKEN_REPLACE_ME`. To restore the map, replace that placeholder in `public/resorts/amanpulo/index.html` with a newly issued restricted **public** Mapbox token (`pk...`), limited to your deployed domain. Do not put a secret token (`sk...`) in frontend code. If you do not configure a public token, the map portion may not load; the other pages and site content remain.
3. Deploy the frontend to Vercel and set `FRONTEND_ORIGIN` on the Render backend to the exact deployed frontend origin.

The frontend calls the separate Render backend for contact and reservation APIs. The backend URL config file may contain only a public URL, never a service-role key, database credential, or other secret.
