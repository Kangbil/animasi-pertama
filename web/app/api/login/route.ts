import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

function signature(value: string) {
  return createHmac("sha256", process.env.STUDIO_SESSION_SECRET || "").update(value).digest("hex");
}

export async function POST(request: NextRequest) {
  const { password } = await request.json().catch(() => ({ password: "" }));
  const expected = process.env.STUDIO_PASSWORD;
  const secret = process.env.STUDIO_SESSION_SECRET;
  if (!expected || !secret) return NextResponse.json({ error: "STUDIO_PASSWORD dan STUDIO_SESSION_SECRET belum diatur." }, { status: 503 });
  const a = Buffer.from(String(password || ""));
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return NextResponse.json({ error: "Kata sandi salah." }, { status: 401 });
  const token = "studio:" + signature("studio");
  const response = NextResponse.json({ ok: true });
  response.cookies.set("studio_session", token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 60 * 60 * 24 * 7 });
  return response;
}

export function isAuthorized(request: NextRequest) {
  const secret = process.env.STUDIO_SESSION_SECRET;
  if (!secret) return false;
  const expected = "studio:" + signature("studio");
  const actual = request.cookies.get("studio_session")?.value || "";
  const a = Buffer.from(actual), b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
