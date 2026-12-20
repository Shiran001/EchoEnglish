// Shared helpers for Echo English reminders.
import { createClient } from "npm:@supabase/supabase-js@2.120.1";
import webpush from "npm:web-push@3.6.7";

// Public half of the VAPID key pair (also in index.html). Not secret.
export const VAPID_PUBLIC_KEY = "BJS1qSV1avDtkqM_nveOC7K_Dy5ypWXvNTdlHx2joxrdHky5XmuHbLE5sOI_yuzvDHcL7Z2V1iAycunYPKJeWG0";
const SUBJECT = "https://echoenglishapp.com/";

export const CORS = {
  // only the app's own site may call these from a browser (the server still checks every request)
  "Access-Control-Allow-Origin": "https://echoenglishapp.com",
  "Vary": "Origin",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "content-type, authorization, apikey, x-client-info",
};

// Sites allowed to call the functions from a browser: the app, www, and the old GitHub address
// (phones that installed the app there may still run it from that address).
const ORIGINS = ["https://echoenglishapp.com", "https://www.echoenglishapp.com", "https://shiran001.github.io"];
// Deno.serve wrapper: answers CORS for whichever allowed site made the request.
export function serve(handler: (req: Request) => Response | Promise<Response>) {
  Deno.serve(async (req) => {
    const res = await handler(req);
    const o = req.headers.get("origin");
    if (o && ORIGINS.includes(o)) {
      const h = new Headers(res.headers);
      h.set("Access-Control-Allow-Origin", o);
      return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
    }
    return res;
  });
}

export const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

export function db() {
  const url = Deno.env.get("SUPABASE_URL")!;
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || Deno.env.get("SUPABASE_SECRET_KEY") || "";
  return createClient(url, key, { auth: { persistSession: false } });
}

let ready = false;
export function initPush(): string | null {
  const priv = Deno.env.get("VAPID_PRIVATE_KEY");
  if (!priv) return "VAPID_PRIVATE_KEY secret is missing";
  if (!ready) { webpush.setVapidDetails(SUBJECT, VAPID_PUBLIC_KEY, priv); ready = true; }
  return null;
}

export type Row = { id: string; endpoint: string; p256dh: string; auth: string; hour: number; tz: string; names: string | null; last_study: string | null; last_sent: string | null };

/** Sends one notification. Returns "sent", "gone" (subscription expired) or an error text. */
export async function send(r: Row, payload: Record<string, string>): Promise<string> {
  try {
    await webpush.sendNotification(
      { endpoint: r.endpoint, keys: { p256dh: r.p256dh, auth: r.auth } },
      JSON.stringify(payload),
      { TTL: 3 * 3600, urgency: "high" },
    );
    return "sent";
  } catch (e) {
    const code = (e as { statusCode?: number }).statusCode;
    if (code === 404 || code === 410) return "gone";
    return "error " + (code ?? (e as Error).message);
  }
}

/** Local date (YYYY-MM-DD) and hour (0-23) in a time zone. */
export function localNow(tz: string, now = new Date()) {
  let parts;
  try {
    parts = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" }).formatToParts(now);
  } catch {
    parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jerusalem", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" }).formatToParts(now);
  }
  const g = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return { date: `${g("year")}-${g("month")}-${g("day")}`, hour: Number(g("hour")) % 24 };
}

const LINES = [
  "אקו מחכה לך! 🦜 שיעור אחד קצר ושומרים על הרצף.",
  "Echo! Echo! הגיע הזמן לכמה מילים חדשות 🦜",
  "רק 3 דקות של אנגלית היום? אקו כבר מוכן 🦜",
  "הרצף שלך מחכה. בואו נלמד משהו קטן עם אקו 🦜",
];
export function reminderFor(r: Row, date: string) {
  const one = r.names && !r.names.includes(",") ? r.names.trim() : "";
  const line = LINES[Number(date.slice(-2)) % LINES.length];
  return { title: one ? `${one}, אקו מחכה לך!` : "אקו מחכה לך!", body: line, url: "./" };
}
