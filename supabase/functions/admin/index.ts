// Learner overview for the app's admin only. The caller's Google sign-in is checked
// on the server; anyone else gets 403.
import { CORS, json, db } from "../_shared/push.ts";

const ADMINS = ["shiranswisa94@gmail.com"];

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "use POST" }, 405);
  const token = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!token) return json({ error: "not signed in" }, 401);
  const sb = db();
  const { data: me, error } = await sb.auth.getUser(token);
  if (error || !me?.user) return json({ error: "not signed in" }, 401);
  if (!ADMINS.includes((me.user.email ?? "").toLowerCase())) return json({ error: "forbidden" }, 403);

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
        email: u.email ?? "",
        created: u.created_at,
        lastSignIn: u.last_sign_in_at ?? null,
        synced: r?.updated_at ?? null,
        profiles: (r?.data?.profiles ?? []).map((p: Record<string, unknown>) => ({
          name: p.name, color: p.color, xp: p.xp ?? 0, streak: p.streak ?? 0, lastDay: p.lastDay ?? null,
          done: Object.keys((p.done as Record<string, unknown>) ?? {}), todayXp: p.todayXp ?? 0, todayDate: p.todayDate ?? null,
        })),
      };
    }),
  });
});
