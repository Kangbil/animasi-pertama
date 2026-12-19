# Pulang Kerja, Kepala Masih di Kantor — Shorts v3 (siluet senja)

Versi ketiga Shorts YouTube "Ada ada saja". Pendekatan berbeda dari v1/v2:
siluet gelap + cahaya senja sebagai bintang, gerakan sedikit tapi halus
(jalan di tempat dengan bob + ayunan tas, duduk bersila bernapas, kepala
menunduk lalu terangkat). Tanpa artikulasi sendi rumit, tanpa perabot ramai,
tanpa progress bar.

## Isi folder

- `index.html` — satu file sumber (HTML + CSS + GSAP via CDN), siap diunggah
  ke repo GitHub. Komposisi HyperFrames 1080x1920, durasi 47,95 detik.
- `vo.mp3` — voice-over (suara cowok lebih berat dan tenang), harus berada
  di samping `index.html` saat render. Timing 10 kalimat sama persis
  dengan v1/v2; kalimat terakhir 42,47–46,35 detik.

## Naskah

1. Sampai rumah jam tujuh. Tapi kepalamu masih di kantor.
2. Badanmu duduk di lantai. Pikiranmu masih di depan bos.
3. "Tadi aku salah ngomong nggak, ya?"
4. "Besok kerjaan itu beres nggak, ya?"
5. Makan nggak kerasa. Anak ngomong, kamu cuma angguk-angguk.
6. Padahal kamu pulang buat istirahat. Bukan buat lembur di kepala.
7. Capek itu bukan cuma soal badan. Kepala yang nggak pernah pulang, itu juga capek.
8. Malam ini, coba satu hal kecil. Taruh HP-nya. Tarik napas.
9. Kerjaan besok biar besok yang mikir. Malam ini, pulang beneran.
10. Kamu juga sering pulang tapi kepalamu ketinggalan di kantor?

Subtitle Inggris kecil di kotak bawah; teks Indonesia besar kinetik per kalimat.

## Cara render

Butuh Node.js + ffmpeg. Dari folder ini:

```bash
# audit frame kunci dulu (contact sheet)
TMPDIR=$PWD/tmp npx -y hyperframes@0.10.24 snapshot . \
  --at 2.2,7,11,17.5,23.5,28.5,35.5,40,45 --no-end -o snapshots

# render penuh 1080x1920
mkdir -p tmp frames-cache renders
TMPDIR=$PWD/tmp npx -y hyperframes@0.10.24 render . \
  -o renders/shorts-pulang-kerja-v3.mp4 --workers 1 \
  --frames-cache-dir $PWD/frames-cache

# versi ringan 720x1280 faststart
ffmpeg -i renders/shorts-pulang-kerja-v3.mp4 \
  -vf scale=720:1280 -c:v libx264 -crf 27 -preset medium \
  -c:a aac -b:a 128k -movflags +faststart \
  renders/shorts-pulang-kerja-v3-ringan.mp4
```

Catatan: di mesin Kang, `chmod go-w ~ ~/.cache` mungkin perlu sebelum
HyperFrames mau jalan, dan `TMPDIR` + `--frames-cache-dir` diarahkan ke
disk home (bukan /tmp yang kecil).
