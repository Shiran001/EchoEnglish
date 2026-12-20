// Learner overview for the app's admin only. The caller's Google sign-in is checked
// on the server; anyone else gets 403.
import { CORS, json, db, serve } from "../_shared/push.ts";

const ADMINS = ["shiranswisa94@gmail.com"];
const num = (v: unknown) => { const n = Number(v); return Number.isFinite(n) ? Math.round(n) : 0; };
const str = (v: unknown, n = 60) => (typeof v === "string" ? v.slice(0, n) : "");
function stats(o: unknown) {
  const r: Record<string, { o: number; t: number; n: number }> = {};
  if (o && typeof o === "object") for (const [k, v] of Object.entries(o).slice(0, 400)) {
    if (v && typeof v === "object") { const x = v as Record<string, unknown>; r[k.slice(0, 40)] = { o: num(x.o), t: num(x.t), n: num(x.n) }; }
  }
  return r;
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "use POST" }, 405);
  const token = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!token) return json({ error: "not signed in" }, 401);
  const sb = db();
  const { data: me, error } = await sb.auth.getUser(token);
  if (error || !me?.user) return json({ error: "not signed in" }, 401);
  // the email must be the admin's AND confirmed through Google, so an email/password sign-up with the same address cannot pass
  const viaGoogle = (me.user.identities ?? []).some((i) => i.provider === "google" && (i.identity_data?.email ?? "").toLowerCase() === (me.user.email ?? "").toLowerCase());
  if (!ADMINS.includes((me.user.email ?? "").toLowerCase()) || !me.user.email_confirmed_at || !viaGoogle) return json({ error: "forbidden" }, 403);

  let b: Record<string, unknown> = {};
  try { b = await req.json(); } catch { /* empty body = overview */ }

  // Delete one profile from one account's backup. The id goes into "dead", so the
  // learner's phones drop it on their next sync instead of uploading it again.
  if (b.action === "delprofile") {
    const uid = String(b.user_id ?? ""), pid = String(b.profile_id ?? "");
    if (!uid || !pid) return json({ error: "missing ids" }, 400);
    const { data: row, error: e } = await sb.from("progress").select("data").eq("user_id", uid).maybeSingle();
    if (e) return json({ error: e.message }, 500);
    if (!row) return json({ error: "not found" }, 404);
    const d = (row.data ?? {}) as { profiles?: { id: string }[]; dead?: Record<string, number> };
    const profiles = (d.profiles ?? []).filter((p) => p.id !== pid);
    const dead = { ...(d.dead ?? {}), [pid]: Date.now() };
    const { error: e3 } = await sb.from("progress")
      .update({ data: { ...d, profiles, dead }, updated_at: new Date().toISOString() }).eq("user_id", uid);
    return e3 ? json({ error: e3.message }, 500) : json({ ok: true });
  }

  const users: { id: string; email?: string; created_at: string; last_sign_in_at?: string }[] = [];
  for (let page = 1; page < 50; page++) {
    const { data, error: e } = await sb.auth.admin.listUsers({ page, perPage: 1000 });
    if (e) return json({ error: e.message }, 500);
    users.push(...data.users);
    if (data.users.length < 1000) break;
  }
  const { data: rows, error: e2 } = await sb.from("progress").select("user_id,data,updated_at");
  if (e2) return json({ error: e2.message }, 500);
  const byId = new Map((rows ?? []).map((r) => [r.user_id, r]));
  return json({
    accounts: users.map((u) => {
      const r = byId.get(u.id);
      return {
        id: u.id,
        email: u.email ?? "",
        created: u.created_at,
        lastSignIn: u.last_sign_in_at ?? null,
        synced: r?.updated_at ?? null,
        profiles: (Array.isArray(r?.data?.profiles) ? r.data.profiles : []).slice(0, 12).map((p: Record<string, unknown>) => ({
          // learners' data is untrusted: send only plain strings and numbers
          id: str(p.id), name: str(p.name, 30), color: str(p.color, 12), xp: num(p.xp), streak: num(p.streak), lastDay: str(p.lastDay, 12) || null,
          done: Object.keys((p.done && typeof p.done === "object" ? p.done : {}) as Record<string, unknown>).slice(0, 2000).map((k) => k.slice(0, 40)),
          todayXp: num(p.todayXp), todayDate: str(p.todayDate, 12) || null, st: stats(p.st),
        })),
      };
    }),
  });
});
