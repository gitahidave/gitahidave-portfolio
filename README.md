# FUTURE_FS_01

## Run locally

1. Set `MONGO_URI`, a long, unique `ADMIN_SECRET`, and either `CLOUDINARY_URL`
   or the three variables `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and
   `CLOUDINARY_API_SECRET` in `server/.env`.
2. Start the API with `cd server && npm install && npm run dev`.
3. Start the portfolio with `cd portfolio && npm install && npm run dev`.

The API defaults to `http://localhost:5000`; set `VITE_API_URL` in the
portfolio environment if it is hosted elsewhere. Set `CLIENT_URL` on the
server when the portfolio is served from a different origin.

## Manage portfolio content

Open `/admin` on the portfolio site and sign in with `ADMIN_SECRET`. The admin
page can create, edit, and delete projects, experience entries, and skills.
Admin access is required for all API writes. The secret is kept in browser
session storage only for the current tab session.
Upload project or skill images directly from the admin page; files are sent
through the authenticated API to Cloudinary. Keep Cloudinary credentials only
on the server and never add them to the frontend environment.

When a database collection is empty, the admin page offers **Import current
defaults** to copy that section's existing portfolio content into MongoDB.
Once saved, the public portfolio uses the database contents, including an
intentionally empty collection.
