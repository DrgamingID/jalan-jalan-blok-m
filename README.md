# Jalan-jalan ke Blok M, yuk? 🐾

Website ajakan jalan ke Blok M, Senin 28 Desember 2026, ditemani kucing yang bisa dicolek.

## Alur

Ajakan → jam berangkat → kendaraan → makan → photobooth → film → ucapan terima kasih dan QR.

## Menyambungkan ke Google Sheets (wajib, sekali saja)

1. Buka spreadsheet tujuan, lalu **Extensions → Apps Script**.
2. Hapus isi editor, tempel isi `apps-script.gs`, lalu simpan.
3. **Deploy → New deployment → Web app**. Isi **Execute as: Me** dan **Who has access: Anyone**, lalu **Deploy** dan izinkan aksesnya.
4. Salin URL yang berakhiran `/exec`, tempel di `SHEET_URL` pada baris atas `script.js`.
5. Coba isi website sekali, lalu pastikan barisnya muncul di spreadsheet.

Siapa pun yang tahu URL itu bisa menambah baris ke spreadsheet. Isi spreadsheet tetap tidak bisa dibaca lewat URL tersebut.

## Mengubah isi

- Kendaraan, makanan, photobooth, film: bagian atas `script.js`
- Teks halaman: `index.html`
- Warna: `:root` di `style.css`
- QR di halaman akhir: ganti `qr-code.png`

Jam tayang film masih memakai jadwal 26 Desember 2026. Perbarui `FILMS` setelah jadwal 28 Desember keluar.

## Menjalankan dan publish

Buka `index.html` di browser. Untuk GitHub Pages: **Settings → Pages → Deploy from a branch → `main` / `(root)`**. Sertakan `qr-code.png`.
