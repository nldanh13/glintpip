// Runs only for addresses that are not a file in "public".
// POST /api/signup saves one beta sign-up in the D1 database bound as DB.
const DEVICES = ["Samsung", "Xiaomi, Redmi or POCO", "OPPO, realme or OnePlus", "vivo", "Google Pixel", "Motorola", "Another brand"];
const EMAIL = /^[^\s@<>"',;:\\()[\]]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/;
const answer = (status, error) => Response.json(error ? { error } : { ok: true }, { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });

async function signup(request, env) {
  if (request.method !== "POST") return answer(405, "method");
  // Only our own pages may send the form.
  if (request.headers.get("Origin") !== new URL(request.url).origin) return answer(403, "origin");
  if (!(Number(request.headers.get("Content-Length")) <= 4096)) return answer(413, "size");
  if (!env.DB) return answer(503, "closed");
  // Slows down floods. The IP address is a short-lived counter key and is not saved.
  if (env.LIMIT && !(await env.LIMIT.limit({ key: request.headers.get("CF-Connecting-IP") || "none" })).success) return answer(429, "busy");

  let form;
  try { form = await request.formData(); } catch { return answer(400, "form"); }
  const text = name => { const v = form.get(name); return typeof v === "string" ? v.trim() : ""; };
  if (text("_gotcha")) return answer(200); // hidden field, only robots fill it in
  const email = text("email").toLowerCase(), device = text("device");
  if (email.length > 254 || !EMAIL.test(email)) return answer(400, "email");
  if (text("agree") !== "yes") return answer(400, "agree");

  // The same answer for a new and a known address, so nobody can test who signed up.
  await env.DB.batch([
    env.DB.prepare("CREATE TABLE IF NOT EXISTS signups (email TEXT PRIMARY KEY, device TEXT, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)"),
    env.DB.prepare("INSERT INTO signups (email, device) VALUES (?, ?) ON CONFLICT (email) DO NOTHING").bind(email, DEVICES.includes(device) ? device : null)
  ]);
  return answer(200);
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== "/api/signup") return env.ASSETS.fetch(request);
    try { return await signup(request, env); }
    catch (e) { console.error("signup failed", e.message); return answer(500, "server"); }
  }
};
