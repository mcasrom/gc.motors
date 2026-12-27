import { NextRequest, NextResponse } from "next/server";
import { adminGuard, clientIp } from "@/lib/ratelimit";
import { readFile, writeFile, mkdir } from "fs/promises";
import { existsSync } from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const BOOKINGS_FILE = path.join(DATA_DIR, "bookings.json");
const JOBS_FILE = path.join(DATA_DIR, "jobs.json");

interface Booking {
  id: string; name: string; phone: string; email?: string;
  vehicleMake?: string; vehicleModel?: string; vehicleYear?: number; vehiclePlate?: string;
  service: string; serviceName?: string; date: string; time: string; description: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  createdAt: string;
}

async function readJSON(file: string): Promise<any[]> {
  try {
    if (!existsSync(file)) return [];
    return JSON.parse(await readFile(file, "utf-8"));
  } catch { return []; }
}

async function writeJSON(file: string, data: any[]) {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(file, JSON.stringify(data, null, 2));
}

const SERVICE_LABELS: Record<string, string> = {
  "oil-change": "Oil Change", "brake-service": "Brake Service", battery: "Battery",
  diagnostics: "Diagnostics", logbook: "Log Book", "pre-purchase": "Pre-Purchase",
  tire: "Tire", "ac-service": "AC", clutch: "Clutch", "timing-belt": "Timing Belt",
  transmission: "Transmission", roadworthy: "Roadworthy", rental: "Rental",
  "used-car": "Used Car", other: "Other",
};

const BOOKING_LIMIT = 10;
const BOOKING_WINDOW_MS = 60 * 60 * 1000;
const bookingBuckets = new Map<string, { count: number; resetAt: number }>();

function requestIp(req: NextRequest): string {
  return (
    req.headers.get("x-real-ip")?.trim() ||
    req.headers.get("cf-connecting-ip")?.trim() ||
    clientIp(req) ||
    "unknown"
  );
}

function allowBooking(req: NextRequest): boolean {
  const now = Date.now();
  if (bookingBuckets.size > 5000) {
    for (const [ip, bucket] of bookingBuckets) {
      if (bucket.resetAt <= now) bookingBuckets.delete(ip);
    }
  }
  const ip = requestIp(req);
  const bucket = bookingBuckets.get(ip);
  if (!bucket || bucket.resetAt <= now) {
    bookingBuckets.set(ip, { count: 1, resetAt: now + BOOKING_WINDOW_MS });
    return true;
  }
  if (bucket.count >= BOOKING_LIMIT) return false;
  bucket.count += 1;
  return true;
}

function cleanText(value: unknown, max: number, keepNewlines = false): string {
  if (typeof value !== "string") return "";
  const s = value
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, " ")
    .trim();
  const out = keepNewlines ? s : s.replace(/\s+/g, " ");
  return out.slice(0, max);
}

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function notifyBooking(b: Booking) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  const isRental = b.service === "rental" || b.service === "used-car";
  const to = isRental
    ? (process.env.BOOKING_TO_RENTALS || "rentals@gcmotors-workshop.com")
    : (process.env.BOOKING_TO_REPAIRS || "repairs@gcmotors-workshop.com");
  const from = process.env.RESEND_FROM || "GCMotors Workshop <bookings@gcmotors-workshop.com>";
  const label = SERVICE_LABELS[b.service] || "Other";
  const vehicle = [b.vehicleMake, b.vehicleModel, b.vehicleYear ? `(${b.vehicleYear})` : "", b.vehiclePlate]
    .filter(Boolean).join(" ");
  const safe = (value: string) => escapeHtml(value).replace(/\n/g, "<br>");
  const rows = ([
    ["Name", b.name], ["Phone", b.phone], ["Email", b.email || "—"],
    ["Service", label], ["Date", `${b.date} ${b.time}`],
    ["Vehicle", vehicle || "—"], ["Notes", b.description || "—"],
  ] as [string, string][]).map(([k, v]) =>
    `<tr><td style="padding:6px 12px;color:#64748b">${escapeHtml(k)}</td><td style="padding:6px 12px;font-weight:600">${safe(v)}</td></tr>`).join("");
  const html = `<div style="font-family:system-ui,sans-serif;max-width:560px;margin:0 auto">
    <h2 style="color:#0f766e">New booking · GCMotors Workshop</h2>
    <p style="color:#475569">${isRental ? "Rental" : "Repairs/Services"} request from the website.</p>
    <table style="border-collapse:collapse;width:100%">${rows}</table>
  </div>`;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from, to: [to], reply_to: b.email || undefined,
        subject: `New booking · ${label} · ${b.name} · ${b.date} ${b.time}`, html,
      }),
    });
    if (!res.ok) console.error("Resend error", res.status, await res.text());
  } catch (e) { console.error("notifyBooking failed", e); }
}

const ADMIN_PIN = process.env.GC_ADMIN_PIN || "";
const isAdmin = (auth: string | null) =>
  auth === `Bearer ${process.env.CRON_SECRET}` || auth === `Bearer ${ADMIN_PIN}`;

export async function POST(req: NextRequest) {
  try {
    let parsed: unknown;
    try {
      parsed = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }
    const body = parsed as Record<string, unknown>;

    if (cleanText(body.website, 120) || cleanText(body._hp, 120)) {
      return NextResponse.json({ success: true, booking: { id: "", date: "", time: "", service: "other" } });
    }

    if (!allowBooking(req)) {
      return NextResponse.json({ error: "Too many booking attempts. Please call or WhatsApp us." }, { status: 429 });
    }

    const name = cleanText(body.name, 100);
    const phone = cleanText(body.phone, 40);
    const email = cleanText(body.email, 160).toLowerCase() || undefined;
    const vehicleMake = cleanText(body.vehicleMake, 60) || undefined;
    const vehicleModel = cleanText(body.vehicleModel, 60) || undefined;
    const vehiclePlate = cleanText(body.vehiclePlate, 20) || undefined;
    const serviceRaw = cleanText(body.service, 40) || "other";
    const service = Object.prototype.hasOwnProperty.call(SERVICE_LABELS, serviceRaw) ? serviceRaw : "other";
    const date = cleanText(body.date, 10);
    const time = cleanText(body.time, 5) || "09:00";
    const description = cleanText(body.description, 2000, true);

    if (!name || !phone || !date) {
      return NextResponse.json({ error: "Name, phone and date required" }, { status: 400 });
    }
    if (body.consent !== true) {
      return NextResponse.json({ error: "Consent to the privacy policy is required" }, { status: 400 });
    }
    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      return NextResponse.json({ error: "Invalid phone number" }, { status: 400 });
    }
    if (email && !EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(`${date}T00:00:00Z`))) {
      return NextResponse.json({ error: "Invalid date" }, { status: 400 });
    }
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
      return NextResponse.json({ error: "Invalid time" }, { status: 400 });
    }

    let vehicleYear: number | undefined;
    if (body.vehicleYear !== undefined && body.vehicleYear !== null && body.vehicleYear !== "") {
      const year = Number(body.vehicleYear);
      if (!Number.isInteger(year) || year < 1900 || year > new Date().getFullYear() + 1) {
        return NextResponse.json({ error: "Invalid vehicle year" }, { status: 400 });
      }
      vehicleYear = year;
    }

    const bookings = await readJSON(BOOKINGS_FILE);
    const booking: Booking = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      name,
      phone,
      email,
      vehicleMake, vehicleModel, vehicleYear, vehiclePlate,
      service,
      date, time, description,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };

    bookings.push(booking);
    await writeJSON(BOOKINGS_FILE, bookings);
    await notifyBooking(booking);

    return NextResponse.json({
      success: true,
      booking: { id: booking.id, date: booking.date, time: booking.time, service: booking.service },
    });
  } catch (e) {
    console.error("booking POST failed", e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const auth = req.headers.get("authorization");
  if (!isAdmin(auth)) {
    const bookings = await readJSON(BOOKINGS_FILE);
    const today = new Date();
    const slots: Record<string, string[]> = {};
    for (let i = 0; i < 14; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() + i);
      const key = d.toISOString().split("T")[0];
      if (d.getDay() === 0) continue;
      const dayBookings = bookings.filter((b: Booking) => b.date === key && b.status !== "cancelled");
      const times = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00"];
      slots[key] = times.filter(t => !dayBookings.some((b: Booking) => b.time === t));
    }
    return NextResponse.json({ slots });
  }

  const bookings = await readJSON(BOOKINGS_FILE);
  bookings.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  return NextResponse.json({ bookings });
}

export async function PATCH(req: NextRequest) {
  const auth = req.headers.get("authorization");
  const _gate = adminGuard(req, isAdmin);
  if (_gate) return _gate;

  const { id, status } = await req.json();
  const bookings = await readJSON(BOOKINGS_FILE);
  const idx = bookings.findIndex((b: any) => b.id === id);
  if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });

  bookings[idx].status = status || bookings[idx].status;

  if (status === "confirmed" || status === "in-progress") {
    const jobs = await readJSON(JOBS_FILE);
    if (!jobs.some((j: any) => j.bookingId === id)) {
      jobs.push({
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        bookingId: id,
        status: status === "in-progress" ? "in-progress" : "pending",
        assignedTo: "", notes: "", parts: [],
        createdAt: new Date().toISOString(),
      });
      await writeJSON(JOBS_FILE, jobs);
    }
  }

  await writeJSON(BOOKINGS_FILE, bookings);
  return NextResponse.json({ success: true });
}
