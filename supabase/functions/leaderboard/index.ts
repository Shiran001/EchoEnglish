// Leaderboard for signed-in learners. Only profiles that chose to join (lb.on) are
// listed; profiles made in the test build are left out.
// Only name, colour, outfit, points and streak leave the server — never emails.
import { CORS, json, db, serve } from "../_shared/push.ts";

const EXCLUDE: string[] = []; // account emails to leave out entirely
const TZ = "Asia/Jerusalem";

// "YYYY-M-D" for a date in Israel time (the app's own day format)
function dayIL(d: Date) {
  const p = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "numeric", day: "numeric" })
    .formatToParts(d);
  const g = (t: string) => Number(p.find((x) => x.type === t)?.value);
  return { y: g("year"), m: g("month"), d: g("day") };
}
const pad = (n: number) => String(n).padStart(2, "0");

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "use POST" }, 405);
  const token = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!token) return json({ error: "not signed in" }, 401);
  const sb = db();
  const { data: me, error } = await sb.auth.getUser(token);
  if (error || !me?.user) return json({ error: "not signed in" }, 401);

  const now = new Date(), t = dayIL(now);
  const today = `${t.y}-${t.m}-${t.d}`;
  const yd = dayIL(new Date(now.getTime() - 864e5)), yday = `${yd.y}-${yd.m}-${yd.d}`;
  // week starts on Sunday (Israel)
  const local = new Date(Date.UTC(t.y, t.m - 1, t.d));
  const ws = new Date(local.getTime() - local.getUTCDay() * 864e5);
  const week = `${ws.getUTCFullYear()}-${pad(ws.getUTCMonth() + 1)}-${pad(ws.getUTCDate())}`;

  // accounts to leave out
  const skip = new Set<string>();
  // listing accounts is slow, so only do it when there is someone to leave out
  if (EXCLUDE.length) for (let page = 1; page < 50; page++) {
    const { data, error: e } = await sb.auth.admin.listUsers({ page, perPage: 1000 });
    if (e) return json({ error: e.message }, 500);
    for (const u of data.users) if (EXCLUDE.includes((u.email ?? "").toLowerCase())) skip.add(u.id);
    if (data.users.length < 1000) break;
  }
  const { data: rows, error: e2 } = await sb.from("progress").select("user_id,data");
  if (e2) return json({ error: e2.message }, 500);

  type P = { id?: string; name?: string; color?: string; outfit?: string; xp?: number; streak?: number;
    lastDay?: string; test?: number; lb?: { on?: number }; wk?: { k?: string; base?: number } };
  const list: { name: string; color: string; outfit: string | null; total: number; week: number; streak: number; me: boolean }[] = [];
  for (const r of rows ?? []) {
    if (skip.has(r.user_id)) continue;
    for (const p of ((Array.isArray(r.data?.profiles) ? r.data.profiles : []) as P[]).slice(0, 12)) {
      if (!p?.lb?.on || p.test) continue;
      const xp = Math.max(0, Math.min(1e6, Number(p.xp ?? 0) || 0));
      const wk = p.wk && p.wk.k === week ? Math.max(0, xp - (Number(p.wk.base ?? xp) || 0)) : 0;
      const st = p.lastDay === today || p.lastDay === yday ? Math.max(0, Math.min(5000, Number(p.streak ?? 0) || 0)) : 0;
      list.push({ name: String(p.name ?? "").slice(0, 20), color: String(p.color ?? "#888").slice(0, 12), outfit: typeof p.outfit === "string" ? p.outfit.slice(0, 30) : null,
        total: xp, week: wk, streak: st, me: r.user_id === me.user.id });
    }
  }
  const top = (k: "week" | "total") => [...list].sort((a, b) => b[k] - a[k] || b.streak - a.streak).slice(0, 50);
  return json({ week: top("week"), all: top("total"), weekStart: week });
});
