# Studio Animasi AI

Web app terpisah untuk mengirim instruksi ke workflow Gemini Assistant dan menjalankan render video yang sudah ada di repository.

## Deploy ke Cloudflare tanpa komputer

Aplikasi disiapkan untuk **Cloudflare Workers melalui OpenNext**. Deploy dapat dijalankan langsung dari GitHub Actions, jadi tidak perlu memasang terminal di HP.

### 1. Siapkan akun Cloudflare

1. Masuk atau buat akun di https://dash.cloudflare.com/
2. Buka **Workers & Pages**.
3. Dari halaman akun, salin **Account ID**.
4. Buat API Token di **My Profile → API Tokens** dengan izin mengelola Workers Scripts pada akun tersebut. Jangan bagikan token di chat.

### 2. Tambahkan GitHub Actions Secrets

Di repository GitHub `Kangbil/animasi-pertama`, buka **Settings → Secrets and variables → Actions → New repository secret**. Tambahkan lima secret berikut:

| Nama secret | Isi |
|---|---|
| `CLOUDFLARE_API_TOKEN` | API Token Cloudflare |
| `CLOUDFLARE_ACCOUNT_ID` | Account ID Cloudflare |
| `STUDIO_GITHUB_TOKEN` | GitHub fine-grained token untuk repository ini, izin **Actions: Read and write** |
| `STUDIO_PASSWORD` | Kata sandi pribadi untuk masuk ke studio |
| `STUDIO_SESSION_SECRET` | String acak panjang untuk menandatangani sesi |

Jangan kirim nilai secret ke chat atau menaruhnya di kode.

### 3. Jalankan deploy

1. Di GitHub repository, buka tab **Actions**.
2. Pilih workflow **Deploy studio to Cloudflare**.
3. Tekan **Run workflow** pada branch `web-studio`.
4. Tunggu sampai workflow selesai dengan status hijau.
5. Buka detail workflow untuk melihat alamat Worker yang dibuat, biasanya berakhiran `.workers.dev`.

Setelah berhasil, studio dapat dibuka dari browser HP melalui alamat tersebut.

## Detail proyek

- Repository: `Kangbil/animasi-pertama`
- Branch aplikasi web: `web-studio`
- Folder aplikasi: `web`
- Worker: `animasi-studio-web`

Gemini API key tetap berada di GitHub Actions Secrets sebagai `GEMINI_API_KEY`; tidak perlu dimasukkan ke Cloudflare atau browser. Aplikasi web memicu workflow Gemini Assistant dan Render video yang sudah ada pada branch `main`. Kode aplikasi web tetap terpisah di branch `web-studio`, sehingga proyek Remotion lama tidak ditimpa.

## Status

Build Next.js dan Cloudflare Worker telah lulus di GitHub Actions. **Deploy publik belum dilakukan** karena masih memerlukan akun Cloudflare dan lima GitHub Actions Secrets di atas. Paket gratis memiliki batas kuota; tidak perlu mengaktifkan layanan berbayar untuk persiapan awal.
