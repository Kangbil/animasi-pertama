import { NextRequest, NextResponse } from "next/server";
import { isAuthorized } from "../login/route";

export async function GET(request: NextRequest) {
  if (!isAuthorized(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const token = process.env.GITHUB_TOKEN;
  if (!token) return NextResponse.json({ error: "GITHUB_TOKEN belum dipasang." }, { status: 503 });
  const response = await fetch("https://api.github.com/repos/Kangbil/animasi-pertama/actions/workflows/gemini-assistant.yml/runs?per_page=5", {
    headers: { Authorization: "Bearer " + token, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" },
    cache: "no-store"
  });
  if (!response.ok) return NextResponse.json({ error: "Tidak dapat membaca aktivitas GitHub." }, { status: 502 });
  const data = await response.json();
  return NextResponse.json({ runs: (data.workflow_runs || []).map((run: any) => ({ id: run.id, name: run.name, status: run.status, conclusion: run.conclusion, html_url: run.html_url, created_at: run.created_at })) });
}
