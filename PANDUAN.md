# Manual Pengurusan 2027: SMK Seri Pagi

Laman statik. Tiada pelayan, tiada Apps Script, tiada kata laluan. Cadangan alamat: `https://tugas.smksp.site`.

## Isi laman

| Tab | Isi |
|---|---|
| Utama | Carian nama guru, model 3D sekolah, pautan empat bidang |
| Pentadbiran, Kurikulum, HEM, Kokurikulum | Semua jawatankuasa, ahli dan senarai tugas daripada Manual Pengurusan 2027. Boleh ditapis ikut nama |
| Pelan sekolah | Blok A hingga E, 4 aras (3, 2, 1, Bawah). Tekan blok untuk buka aras. Sesi pagi/petang. Tekan bilik untuk guru tingkatan atau penyelaras bilik |
| Tugas saya | Cari nama, ringkasan tugas, borang maklumat guru (1 hingga 17), gambar, pratonton, muat turun PDF. Bahagian 14 diisi sendiri daripada manual |

## Pasang di GitHub Pages

1. github.com > **New repository** > nama `manual-pengurusan-2027` > **Public** > **Create repository**.
2. **Add file > Upload files** > seret semua isi folder ini (termasuk folder `lib`) > **Commit changes**.
3. **Settings > Pages** > *Deploy from a branch* > **main**, **/ (root)** > **Save**.
4. Namecheap > `smksp.site` > **Advanced DNS** > rekod **CNAME**: Host `tugas`, Value `username.github.io`.
5. GitHub **Settings > Pages > Custom domain** > `tugas.smksp.site` > **Save** > tandakan **Enforce HTTPS**.

Guna alamat lain? Ubah fail `CNAME`.

## Kemas kini data

Semua data dalam **`data.js`**.

- **Tukar ahli**: cari nombor unit (cth. `id:"1.15"`), ubah baris `["Jawatan", "Nama", "Catatan", "Subbahagian"]`.
- Ejaan nama mesti sama dengan senarai `guru:` di bahagian atas. Guru baharu: tambah nama dalam senarai itu dahulu.
- `"?"` = belum dilantik. Nama bermula `*` = kumpulan, cth. `"*Semua Ketua Panitia"`.
- **Guru tingkatan** disimpan di dua tempat: `kelas:` (untuk pelan 3D) dan unit `3.14` (untuk tugas). Ubah kedua-duanya.
- **Bilik dan kelas**: bahagian `window.PELAN` di bawah `data.js`.

## Privasi

- Laman hanya mengandungi nama guru dan tugas. Tiada No. KP, alamat atau telefon.
- Maklumat yang diisi dalam borang kekal dalam pelayar guru. Ia hilang apabila tab ditutup, kecuali guru menandakan *Ingat maklumat saya pada peranti ini*.

## Sudah disahkan (29/12/2026)

- Ejaan 110 nama guru ikut senarai nama sebenar daripada Cikgu Hazziq. Nama yang dieja lain dalam manual disatukan ke ejaan ini.
- Blok A dan B: bilik pertama (cth. A1) di hujung yang dekat dengan Blok E. Blok C, D dan E: bilik pertama (cth. C1, D1) di hujung kanan apabila dilihat dari papan nama sekolah (`balik` dalam `PELAN`). Kecuali **Blok E aras Bawah**: bilik pertama (Stor) di hujung kiri.
- AJK Kelab Guru dan Staf (1.15) belum dilantik. Isi dalam `data.js` apabila ada: ganti `"?"` dengan nama.
- `4 SK` (D10) dalam PDF pelan ialah kelas yang sama dengan `4 SRT` dalam senarai guru tingkatan. Sistem guna `4 SRT`. Guru tingkatan: Saeidah binti Mohd Jamaluddin.
- Rafidah binti Abd. Rahman sudah bersara dan tidak dimasukkan.
