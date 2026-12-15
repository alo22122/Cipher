// Supabase Edge Function: untis-sync
// Holt den aktuellen Wochenplan (inkl. Entfall & Vertretung) von WebUntis
// und speichert ihn gecacht in public.app_settings (key = 'untis_timetable_cache').
//
// Benötigte Secrets in Supabase (Edge Functions -> Secrets):
//   UNTIS_SERVER   = helmholtz-hilden.webuntis.com
//   UNTIS_SCHOOL   = helmholtz-hilden
//   UNTIS_USER     = <WebUntis Benutzername>
//   UNTIS_PASS     = <WebUntis Passwort>
//   UNTIS_CLASS_ID = 2220

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

function fmtTime(hhmmInt: number): string {
  const s = String(hhmmInt).padStart(4, "0");
  return `${s.slice(0, 2)}:${s.slice(2, 4)}`;
}

function fmtDateYmd(d: Date): number {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return Number(`${y}${m}${day}`);
}

function getMondayToFriday(): { startDate: number; endDate: number } {
  const now = new Date();
  const day = now.getDay(); // 0=So..6=Sa
  const diffToMon = day === 0 ? 1 : day === 6 ? 2 : 1 - day;
  const mon = new Date(now);
  mon.setDate(now.getDate() + diffToMon);
  const fri = new Date(mon);
  fri.setDate(mon.getDate() + 4);
  return { startDate: fmtDateYmd(mon), endDate: fmtDateYmd(fri) };
}

async function untisRpc(rpcUrl: string, method: string, params: Record<string, unknown>, cookie?: string) {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (cookie) headers["Cookie"] = cookie;

  const res = await fetch(rpcUrl, {
    method: "POST",
    headers,
    body: JSON.stringify({ id: "cipher-sync", method, params, jsonrpc: "2.0" }),
  });
  const json = await res.json();
  if (json.error) throw new Error(`WebUntis (${method}): ${json.error.message || JSON.stringify(json.error)}`);
  return { result: json.result, setCookie: res.headers.get("set-cookie") };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const sb = createClient(supabaseUrl, serviceRoleKey);

    const server = Deno.env.get("UNTIS_SERVER") || "helmholtz-hilden.webuntis.com";
    const school = Deno.env.get("UNTIS_SCHOOL") || "helmholtz-hilden";
    const user = Deno.env.get("UNTIS_USER");
    const password = Deno.env.get("UNTIS_PASS");
    const classId = Number(Deno.env.get("UNTIS_CLASS_ID") || "2220");

    if (!user || !password) {
      throw new Error("UNTIS_USER oder UNTIS_PASS fehlen in den Supabase Edge Function Secrets.");
    }

    const rpcUrl = `https://${server}/WebUntis/jsonrpc.do?school=${encodeURIComponent(school)}`;

    // 1. Login bei WebUntis
    const auth = await untisRpc(rpcUrl, "authenticate", { user, password, client: "CipherApp" });
    const sessionId = auth.result?.sessionId;
    const cookie = sessionId ? `JSESSIONID=${sessionId}` : (auth.setCookie?.split(";")[0] || "");

    try {
      const { startDate, endDate } = getMondayToFriday();

      // 2. Stundenplan + Stammdaten abrufen
      const [ttRes, suRes, teRes, roRes] = await Promise.all([
        untisRpc(rpcUrl, "getTimetable", {
          options: {
            element: { id: classId, type: 1 },
            startDate,
            endDate,
            showInfo: true,
            showSubstText: true,
            showLsText: true,
            klasseFields: ["id", "name"],
            roomFields: ["id", "name"],
            subjectFields: ["id", "name"],
            teacherFields: ["id", "name"],
          },
        }, cookie).catch(() =>
          untisRpc(rpcUrl, "getTimetable", { id: classId, type: 1, startDate, endDate }, cookie)
        ),
        untisRpc(rpcUrl, "getSubjects", {}, cookie).catch(() => ({ result: [] })),
        untisRpc(rpcUrl, "getTeachers", {}, cookie).catch(() => ({ result: [] })),
        untisRpc(rpcUrl, "getRooms", {}, cookie).catch(() => ({ result: [] })),
      ]);

      const suMap = new Map((suRes.result || []).map((x: any) => [x.id, x.name]));
      const teMap = new Map((teRes.result || []).map((x: any) => [x.id, x.name]));
      const roMap = new Map((roRes.result || []).map((x: any) => [x.id, x.name]));

      const dayNames: Record<number, string> = {
        1: "Montag",
        2: "Dienstag",
        3: "Mittwoch",
        4: "Donnerstag",
        5: "Freitag",
      };

      const grouped: Record<number, any[]> = { 1: [], 2: [], 3: [], 4: [], 5: [] };

      for (const lesson of ttRes.result || []) {
        const dStr = String(lesson.date);
        const dt = new Date(Number(dStr.slice(0, 4)), Number(dStr.slice(4, 6)) - 1, Number(dStr.slice(6, 8)));
        const dow = dt.getDay();
        if (dow < 1 || dow > 5) continue;

        const subject = (lesson.su || []).map((s: any) => s.name || suMap.get(s.id) || "").filter(Boolean).join("/") || "Unterricht";
        const teacher = (lesson.te || []).map((t: any) => t.name || teMap.get(t.id) || "").filter(Boolean).join("/");
        const room = (lesson.ro || []).map((r: any) => r.name || roMap.get(r.id) || "").filter(Boolean).join("/");

        grouped[dow].push({
          start: fmtTime(lesson.startTime),
          end: fmtTime(lesson.endTime),
          subject,
          teacher,
          room,
          code: lesson.code || "", // "cancelled" | "irregular" | ""
          info: lesson.substText || lesson.lstext || lesson.info || "",
          type: "lesson",
        });
      }

      // Sortieren & Standard-Pausen dazwischen einfügen
      const timetable: Record<number, { dayName: string; blocks: any[] }> = {};
      for (let d = 1; d <= 5; d++) {
        const lessons = grouped[d].sort((a, b) => a.start.localeCompare(b.start));
        const blocks: any[] = [];
        let addedBreak1 = false;
        let addedBreak2 = false;
        let addedLunch = false;

        for (const l of lessons) {
          if (!addedBreak1 && l.start >= "09:55") {
            blocks.push({ start: "09:35", end: "09:55", subject: "1. Pause", type: "break" });
            addedBreak1 = true;
          }
          if (!addedBreak2 && l.start >= "11:50") {
            blocks.push({ start: "11:30", end: "11:50", subject: "2. Pause", type: "break" });
            addedBreak2 = true;
          }
          if (!addedLunch && l.start >= "13:40") {
            blocks.push({ start: "12:35", end: "13:40", subject: "Mittagspause", type: "break" });
            addedLunch = true;
          }
          blocks.push(l);
        }
        timetable[d] = { dayName: dayNames[d], blocks };
      }

      const payload = {
        syncedAt: new Date().toISOString(),
        timetable,
      };

      // 3. In app_settings cachen (minimaler Egress für alle Schüler)
      const { error: upErr } = await sb.from("app_settings").upsert({
        key: "untis_timetable_cache",
        value: JSON.stringify(payload),
        updated_at: new Date().toISOString(),
      });
      if (upErr) throw upErr;

      return new Response(JSON.stringify({ ok: true, syncedAt: payload.syncedAt }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    } finally {
      await untisRpc(rpcUrl, "logout", {}, cookie).catch(() => {});
    }
  } catch (err: any) {
    return new Response(JSON.stringify({ ok: false, error: err.message || String(err) }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
