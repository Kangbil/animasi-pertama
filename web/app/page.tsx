"use client";

import { useEffect, useState } from "react";

type Run = { id: number; status: string; conclusion: string | null; html_url: string; created_at: string; name: string };

export default function Home() {
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [task, setTask] = useState("");
  const [busy, setBusy] = useState(false);
  const [rendering, setRendering] = useState(false);
  const [notice, setNotice] = useState("");
  const [runs, setRuns] = useState<Run[]>([]);

  async function loadRuns() {
    const response = await fetch("/api/runs");
    if (response.ok) {
      const data = await response.json();
      setRuns(data.runs ?? []);
    }
  }

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setNotice("");
    const response = await fetch("/api/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    if (response.ok) { setLoggedIn(true); setNotice("Berhasil masuk."); }
    else setNotice("Kata sandi salah atau konfigurasi belum lengkap.");
  }

  async function startRender() {\n    setRendering(true); setNotice("Memulai proses render video di GitHub Actions…");\n    const response = await fetch("/api/render", { method: "POST" });\n    const data = await response.json().catch(() => ({}));\n    setRendering(false);\n    if (response.ok) { setNotice("Render dimulai. Pantau aktivitas terbaru untuk melihat hasilnya."); setTimeout(loadRuns, 5000); }\n    else setNotice(data.error || "Gagal memulai render.");\n  }\n\n  async function sendTask(e: React.FormEvent) {
    e.preventDefault();
    if (!task.trim()) return;
    setBusy(true); setNotice("Mengirim instruksi ke Gemini melalui GitHub Actions…");
    const response = await fetch("/api/assistant", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ task }) });
    const data = await response.json().catch(() => ({}));
    setBusy(false);
    if (response.ok) { setNotice("Instruksi terkirim. Gemini sedang mengerjakan proyek."); setTask(""); setTimeout(loadRuns, 5000); }
    else setNotice(data.error || "Gagal mengirim instruksi.");
  }

  useEffect(() => { if (loggedIn) { loadRuns(); const timer = setInterval(loadRuns, 15000); return () => clearInterval(timer); } }, [loggedIn]);

  if (!loggedIn) return <main className="login-shell"><section className="login-card"><div className="brand-mark">✦</div><p className="eyebrow">RUANG KERJA KREATIF</p><h1>Studio Animasi AI</h1><p className="muted">Masuk ke studio pribadimu untuk memberi instruksi dan memantau proses pembuatan animasi.</p><form onSubmit={login}><label htmlFor="password">Kata sandi studio</label><input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Masukkan kata sandi" required/><button className="primary" type="submit">Masuk ke studio <span>→</span></button></form>{notice && <p className="notice">{notice}</p>}<p className="tiny">Akses pribadi · Kunci API disimpan di server</p></section></main>;

  return <main className="app-shell">
    <header className="topbar"><div className="brand"><div className="brand-mark small">✦</div><div><strong>Studio Animasi AI</strong><span>WORKSPACE PRIBADI</span></div></div><div className="live"><i/> Terhubung ke GitHub</div></header>
    <section className="hero"><p className="eyebrow">AI STORY & ANIMATION WORKSPACE</p><h1>Wujudkan cerita<br/><em>menjadi animasi.</em></h1><p className="muted">Tulis ide atau perintahmu. Gemini akan membantu mengembangkan proyek Remotion yang sudah ada.</p></section>
    <section className="composer card"><div className="section-heading"><div><span className="step">01</span><h2>Instruksi untuk Gemini</h2></div><span className="tag">AI ASSISTANT</span></div><form onSubmit={sendTask}><textarea value={task} onChange={e => setTask(e.target.value)} placeholder="Contoh: Buat adegan petani sedang mencangkul di sawah saat matahari terbit. Gerakan tubuh dan lingkungan harus terasa hidup, sinematik, dan konsisten. Jangan gunakan gaya SVG tempelan." rows={6}/><div className="composer-foot"><span className="tiny">Perubahan dikerjakan pada branch utama sesuai workflow saat ini.</span><button className="primary" disabled={busy || !task.trim()}>{busy ? "Mengirim…" : "Kirim instruksi  →"}</button></div></form>{notice && <p className="notice">{notice}</p>}</section>
    <section className="card runs"><div className="section-heading"><div><span className="step">02</span><h2>Render video</h2></div><span className="tag">REMOTION</span></div><p className="muted">Jalankan proses pembuatan video dari proyek yang tersimpan di branch utama.</p><button className="primary" type="button" onClick={startRender} disabled={rendering} style={{width:"100%",marginTop:8}}>{rendering ? "Menyiapkan render…" : "▶  Render video sekarang"}</button></section>\n    <section className="card runs"><div className="section-heading"><div><span className="step">03</span><h2>Aktivitas terbaru</h2></div><button className="refresh" onClick={loadRuns}>↻ Perbarui</button></div>{runs.length === 0 ? <div className="empty"><span>◷</span><p>Belum ada aktivitas yang ditampilkan.</p><small>Setelah instruksi dikirim, proses Gemini akan muncul di sini.</small></div> : runs.slice(0,5).map(run => <article className="run-row" key={run.id}><div className="run-icon">✦</div><div className="run-info"><strong>{run.name}</strong><span>{new Date(run.created_at).toLocaleString("id-ID")}</span></div><span className={"status " + (run.conclusion || run.status)}>{run.conclusion || run.status}</span><a href={run.html_url} target="_blank" rel="noreferrer" aria-label="Buka detail workflow">↗</a></article>)}</section>
    <footer>Studio ini menggunakan GitHub Actions dan Gemini yang sudah terhubung ke repository-mu.</footer>
  </main>;
}
