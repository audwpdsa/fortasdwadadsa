# rbx-clone

1. Create a repo, upload `index.html`, `styles.css`, `app.js`, `README.md`.
2. Settings → Pages → Source: `Deploy from a branch` → `main` / `/ (root)` → Save.
3. (Cookie capture) Cloudflare dashboard → Workers & Pages → Create Worker → paste `worker.js` → Deploy.
   Copy the `https://xxx.workers.dev` URL and put it in `CONFIG.WORKER` inside `app.js`.
4. Done.

Without step 3 the site still works: creds are sent, cookie field just says "not captured".
