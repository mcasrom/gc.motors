import { NextRequest, NextResponse } from "next/server";
import { appendFile, mkdir } from "fs/promises";
import path from "path";

const DIR = path.join(process.cwd(), "data");
const FILE = path.join(DIR, "events.jsonl");
// Eventos de conversión permitidos (first-party, sin PII).
const ALLOWED = new Set([
  "click_whatsapp",
  "click_call",
  "booking_submit",
  "booking_success",
  "view_fleet",
  "view_map",
  "funnel_start",
  "play_promo",
  "click_guide",
  "click_book",
]);
const META_KEYS = new Set(["where", "need", "service", "from"]);

function cleanMetaValue(value: unknown): string | number | boolean | undefined {
  if (typeof value === "string") {
    return value.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, 80);
  }
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "boolean") return value;
  return undefined;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const event = String(body?.event || "");
    if (!ALLOWED.has(event)) return NextResponse.json({ ok: false }, { status: 400 });

    const input = body?.meta && typeof body.meta === "object" && !Array.isArray(body.meta)
      ? (body.meta as Record<string, unknown>)
      : {};
    const meta: Record<string, string | number | boolean> = {};
    for (const key of Object.keys(input).slice(0, 8)) {
      if (!META_KEYS.has(key)) continue;
      const value = cleanMetaValue(input[key]);
      if (value !== undefined) meta[key] = value;
    }

    const rec = {
      ts: new Date().toISOString(),
      event,
      meta,
      ref: (req.headers.get("referer") || "").slice(0, 200),
      ua: (req.headers.get("user-agent") || "").slice(0, 120),
    };
    await mkdir(DIR, { recursive: true });
    await appendFile(FILE, JSON.stringify(rec) + "\n");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
