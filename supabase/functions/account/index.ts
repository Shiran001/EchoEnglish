// Called by the app with the signed-in user's token: deletes that user's account.
// The progress row goes with it (on delete cascade).
import { CORS, json, db, serve } from "../_shared/push.ts";

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "use POST" }, 405);
  const token = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!token) return json({ error: "not signed in" }, 401);
  let b: Record<string, unknown> = {};
  try { b = await req.json(); } catch { /* empty body */ }
  if (b.action !== "delete") return json({ error: "bad action" }, 400);
  const sb = db();
  const { data, error } = await sb.auth.getUser(token);
  if (error || !data?.user) return json({ error: "not signed in" }, 401);
  const del = await sb.auth.admin.deleteUser(data.user.id);
  return del.error ? json({ error: del.error.message }, 500) : json({ ok: true });
});
