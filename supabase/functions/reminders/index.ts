// Called by the app: turn reminders on/off, report a lesson done today, or send a test.
import { CORS, json, db, serve, initPush, send, type Row } from "../_shared/push.ts";

const PUSH_HOSTS = ["web.push.apple.com", "fcm.googleapis.com", "updates.push.services.mozilla.com", "notify.windows.com", "push.services.mozilla.com"];
const isDate = (s: unknown) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s);

function okEndpoint(ep: unknown): ep is string {
  if (typeof ep !== "string" || ep.length > 1000) return false;
  try {
    const u = new URL(ep);
    return u.protocol === "https:" && PUSH_HOSTS.some((h) => u.hostname === h || u.hostname.endsWith("." + h));
  } catch { return false; }
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "use POST" }, 405);
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return json({ error: "bad json" }, 400); }
  const endpoint = b.endpoint;
  if (!okEndpoint(endpoint)) return json({ error: "bad endpoint" }, 400);
  const sb = db();

  switch (b.action) {
    case "subscribe": {
      const keys = (b.keys ?? {}) as Record<string, unknown>;
      const p256dh = keys.p256dh, auth = keys.auth;
      if (typeof p256dh !== "string" || typeof auth !== "string" || p256dh.length > 200 || auth.length > 100) return json({ error: "bad keys" }, 400);
      const hour = Number(b.hour);
      if (!Number.isInteger(hour) || hour < 0 || hour > 23) return json({ error: "bad hour" }, 400);
      let tz = typeof b.tz === "string" && b.tz.length < 60 ? b.tz : "Asia/Jerusalem";
      try { new Intl.DateTimeFormat("en", { timeZone: tz }); } catch { tz = "Asia/Jerusalem"; }
      const names = typeof b.names === "string" ? b.names.slice(0, 80) : null;
      const row: Record<string, unknown> = { endpoint, p256dh, auth, hour, tz, names, updated_at: new Date().toISOString() };
      if (isDate(b.last_study)) row.last_study = b.last_study;
      const { error } = await sb.from("reminder_subs").upsert(row, { onConflict: "endpoint" });
      return error ? json({ error: error.message }, 500) : json({ ok: true });
    }
    case "studied": {
      if (!isDate(b.date)) return json({ error: "bad date" }, 400);
      const { error } = await sb.from("reminder_subs").update({ last_study: b.date, updated_at: new Date().toISOString() }).eq("endpoint", endpoint);
      return error ? json({ error: error.message }, 500) : json({ ok: true });
    }
    case "unsubscribe": {
      const { error } = await sb.from("reminder_subs").delete().eq("endpoint", endpoint);
      return error ? json({ error: error.message }, 500) : json({ ok: true });
    }
    case "test": {
      const miss = initPush();
      if (miss) return json({ error: miss }, 500);
      const { data } = await sb.from("reminder_subs").select("*").eq("endpoint", endpoint).maybeSingle();
      if (!data) return json({ error: "not subscribed" }, 404);
      // at most one test reminder per minute per phone
      if (data.last_test && Date.now() - new Date(data.last_test).getTime() < 60_000) return json({ error: "wait a minute" }, 429);
      await sb.from("reminder_subs").update({ last_test: new Date().toISOString() }).eq("endpoint", endpoint);
      const res = await send(data as Row, { title: "אקו כאן! 🦜", body: "זו תזכורת לבדיקה. ככה ייראו התזכורות היומיות.", url: "./" });
      if (res === "gone") await sb.from("reminder_subs").delete().eq("endpoint", endpoint);
      return json({ result: res }, res === "sent" ? 200 : 502);
    }
    case "status": {
      const { data: sub } = await sb.from("reminder_subs").select("hour,tz,last_study,last_sent,updated_at").eq("endpoint", endpoint).maybeSingle();
      const { data: run } = await sb.from("reminder_runs").select("ran_at,checked,due,sent,errors").order("ran_at", { ascending: false }).limit(1).maybeSingle();
      return json({ sub: sub ?? null, lastRun: run ?? null });
    }
    default:
      return json({ error: "unknown action" }, 400);
  }
});
