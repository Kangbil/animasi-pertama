import { NextRequest, NextResponse } from "next/server";
import { isAuthorized } from "@/lib/auth";

export async function GET(request: NextRequest) {
  if (!isAuthorized(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const token = process.env.GITHUB_TOKEN;
  if (!token) return NextResponse.json({ error: "GITHUB_TOKEN belum dipasang." }, { status: 503 });
  const headers = { Authorization: "Bearer " + token, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
  const base = "https://api.github.com/repos/Kangbil/animasi-pertama/actions/workflows/";
  const [assistantResponse, renderResponse] = await Promise.all([
    fetch(base + "gemini-assistant.yml/runs?per_page=5", { headers, cache: "no-store" }),
    fetch(base + "render.yml/runs?per_page=5", { headers, cache: "no-store" })
  ]);
  if (!assistantResponse.ok || !renderResponse.ok) return NextResponse.json({ error: "Tidak dapat membaca aktivitas GitHub." }, { status: 502 });
  const [assistantData, renderData] = await Promise.all([assistantResponse.json(), renderResponse.json()]);
  const runs = [...(assistantData.workflow_runs || []), ...(renderData.workflow_runs || [])]
    .map((run: any) => ({ id: run.id, name: run.name, status: run.status, conclusion: run.conclusion, html_url: run.html_url, created_at: run.created_at }))
    .sort((a: any, b: any) => Date.parse(b.created_at) - Date.parse(a.created_at))
    .slice(0, 8);
  return NextResponse.json({ runs });
}
