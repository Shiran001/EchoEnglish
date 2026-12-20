// Called every hour by the database job. Sends today's reminder to every phone
// whose chosen hour it is now (in its own time zone) and that has not studied today.
// Safe to call any number of times: at most one reminder per phone per day.
import { CORS, json, db, serve, initPush, send, localNow, reminderFor, type Row } from "../_shared/push.ts";

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  // Once CRON_SECRET is set (same value as the Vault secret "echo_cron_secret"), only the hourly job may run this.
  const secret = Deno.env.get("CRON_SECRET");
  if (secret && req.headers.get("x-cron-key") !== secret) return json({ error: "forbidden" }, 403);
  const miss = initPush();
  if (miss) return json({ error: miss }, 500);
  const sb = db();
  // Anyone can reach this URL, so do the work at most once per clock hour: extra calls only return.
  const hourStart = new Date(); hourStart.setUTCMinutes(0, 0, 0);
  const { data: last } = await sb.from("reminder_runs").select("ran_at").gte("ran_at", hourStart.toISOString()).limit(1).maybeSingle();
  if (last) return json({ skipped: "already ran this hour" });
  // phones that stopped using the app long ago (or fake entries) are dropped
  await sb.from("reminder_subs").delete().lt("updated_at", new Date(Date.now() - 120 * 864e5).toISOString());
  const { data, error } = await sb.from("reminder_subs").select("*");
  if (error) return json({ error: error.message }, 500);

  const now = new Date();
  let due = 0, sent = 0, removed = 0;
  const errors: string[] = [];
  for (const r of (data ?? []) as Row[]) {
    const { date, hour } = localNow(r.tz, now);
    if (hour !== r.hour || r.last_study === date || r.last_sent === date) continue;
    due++;
    const res = await send(r, reminderFor(r, date));
    if (res === "sent") {
      sent++;
      await sb.from("reminder_subs").update({ last_sent: date }).eq("id", r.id);
    } else if (res === "gone") {
      removed++;
      await sb.from("reminder_subs").delete().eq("id", r.id);
    } else errors.push(res);
  }
  const summary = { checked: data?.length ?? 0, due, sent, removed, errors };
  await sb.from("reminder_runs").insert({ checked: summary.checked, due, sent, removed, errors: errors.length ? errors.join("; ").slice(0, 500) : null });
  await sb.from("reminder_runs").delete().lt("ran_at", new Date(Date.now() - 7 * 864e5).toISOString());
  return json(summary);
});
