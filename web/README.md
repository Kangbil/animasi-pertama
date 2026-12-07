# Studio Animasi AI

Web app terpisah untuk mengirim instruksi ke workflow Gemini Assistant dan menjalankan render video yang sudah ada di repository.

## Target hosting: Cloudflare Workers

Aplikasi menggunakan Next.js API routes, sehingga deploy sebagai **Cloudflare Worker melalui OpenNext** (bukan Cloudflare Pages static export).

### Persiapan Cloudflare

1. Masuk atau buat akun di https://dash.cloudflare.com/
2. Buka **Workers & Pages** dan pastikan akun sudah aktif.
3. Deploy dari komputer dengan Wrangler, dari folder `web`:
   ```bash
   npm install
   npx wrangler login
   npm run deploy
   ```
   Perintah login akan membuka proses otorisasi Cloudflare. Setelah berhasil, perintah deploy akan membuat Worker bernama `animasi-studio-web`.

### Secrets yang wajib dipasang

Atur secrets di Worker `animasi-studio-web` melalui Cloudflare Dashboard (Workers & Pages → animasi-studio-web → Settings → Variables and Secrets), atau gunakan Wrangler:

```bash
npx wrangler secret put GITHUB_TOKEN
npx wrangler secret put STUDIO_PASSWORD
npx wrangler secret put STUDIO_SESSION_SECRET
```

- `GITHUB_TOKEN`: GitHub fine-grained personal access token, dibatasi hanya ke repository `Kangbil/animasi-pertama`, dengan **Actions: Read and write**.
- `STUDIO_PASSWORD`: kata sandi pribadi untuk membuka studio.
- `STUDIO_SESSION_SECRET`: string acak panjang untuk menandatangani sesi.

Jangan kirim atau menaruh nilai rahasia tersebut di kode, chat, atau variabel `NEXT_PUBLIC_*`.

Gemini API key tetap berada di GitHub Actions Secrets sebagai `GEMINI_API_KEY`; tidak perlu dimasukkan ke Cloudflare atau browser.

## Repository dan branch

- Repository: `Kangbil/animasi-pertama`
- Branch aplikasi web: `web-studio`
- Folder aplikasi: `web`
- Worker: `animasi-studio-web`

Aplikasi web memicu workflow Gemini Assistant dan Render video yang sudah ada pada branch `main`. Kode aplikasi web tetap terpisah di branch `web-studio`, sehingga proyek Remotion yang lama tidak ditimpa.

## Catatan

Build Next.js dan Cloudflare Worker telah lulus di GitHub Actions. **Deploy publik belum dilakukan** karena memerlukan otorisasi akun Cloudflare. Hosting dan GitHub Actions memiliki batas kuota paket gratis; penggunaan berbayar tidak perlu diaktifkan untuk persiapan awal.
