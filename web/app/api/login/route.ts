import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { password } = await request.json().catch(() => ({ password: "" }));
  const expected = process.env.STUDIO_PASSWORD;
  const secret = process.env.STUDIO_SESSION_SECRET;
  if (!expected || !secret) return NextResponse.json({ error: "STUDIO_PASSWORD dan STUDIO_SESSION_SECRET belum diatur." }, { status: 503 });
  const a = Buffer.from(String(password || ""));
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return NextResponse.json({ error: "Kata sandi salah." }, { status: 401 });
  const token = "studio:" + createHmac("sha256", secret).update("studio").digest("hex");
  const response = NextResponse.json({ ok: true });
  response.cookies.set("studio_session", token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 60 * 60 * 24 * 7 });
  return response;
}
