import { NextRequest, NextResponse } from "next/server";
import { isAuthorized } from "../login/route";

export async function POST(request: NextRequest) {
  if (!isAuthorized(request)) return NextResponse.json({ error: "Silakan masuk terlebih dahulu." }, { status: 401 });
  const { task } = await request.json().catch(() => ({ task: "" }));
  if (typeof task !== "string" || !task.trim() || task.length > 5000) return NextResponse.json({ error: "Instruksi harus diisi (maksimal 5.000 karakter)." }, { status: 400 });
  const token = process.env.GITHUB_TOKEN;
  if (!token) return NextResponse.json({ error: "GITHUB_TOKEN belum dipasang di pengaturan hosting." }, { status: 503 });
  const response = await fetch("https://api.github.com/repos/Kangbil/animasi-pertama/actions/workflows/gemini-assistant.yml/dispatches", {
    method: "POST",
    headers: { Authorization: "Bearer " + token, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" },
    body: JSON.stringify({ ref: "main", inputs: { task: task.trim() } }),
    cache: "no-store"
  });
  if (!response.ok) return NextResponse.json({ error: "GitHub menolak instruksi. Periksa izin token dan workflow. (" + response.status + ")" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
