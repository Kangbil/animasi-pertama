# Studio Animasi AI

Web app terpisah untuk mengirim instruksi ke workflow Gemini yang sudah ada di repository.

## Deploy ke Vercel

1. Import repository `Kangbil/animasi-pertama` ke Vercel.
2. Pilih branch `web-studio`.
3. Atur **Root Directory** menjadi `web`.
4. Framework preset: Next.js.
5. Tambahkan Environment Variables berikut (server-side, jangan gunakan awalan NEXT_PUBLIC_):
   - `GITHUB_TOKEN`: GitHub fine-grained PAT untuk repository ini, dengan **Actions: Read and write**. Berikan akses hanya ke repository ini.
   - `STUDIO_PASSWORD`: kata sandi pribadi untuk membuka studio.
   - `STUDIO_SESSION_SECRET`: string acak panjang untuk menandatangani sesi.
6. Deploy.

Gemini API key tetap berada di GitHub Actions Secrets seperti pengaturan workflow yang sudah ada. Jangan masukkan Gemini API key ke browser atau ke variabel NEXT_PUBLIC.

## Catatan

Aplikasi ini hanya memicu workflow Gemini Assistant yang sudah ada pada branch `main`. Render video tetap mengikuti workflow Render video yang ada. Hosting gratis dan GitHub Actions memiliki batas kuota; tidak ada layanan berbayar yang perlu diaktifkan untuk tahap awal.
