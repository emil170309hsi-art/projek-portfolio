Buatkan saya website Portofolio Personal menggunakan ReactJS + Vite dan CSS murni (tanpa Tailwind, Bootstrap, Chakra UI, atau framework CSS lainnya).

Ketentuan proyek:

1. Gunakan React Router DOM untuk membuat Single Page Application (SPA) dengan halaman:
   - Home (/)
   - About (/about)
   - Project (/project)
   - Contact (/contact)

2. Struktur folder harus rapi dan mudah dipahami:
   src/
   ├── components/
   ├── pages/
   ├── data/
   ├── styles/
   ├── App.jsx
   └── main.jsx

3. Halaman Home:
   - Hero section dengan foto profil placeholder
   - Nama lengkap
   - Deskripsi singkat
   - Tombol menuju halaman Project dan Contact

4. Halaman About:
   - Profil lengkap
   - Riwayat pendidikan
   - Daftar skill menggunakan array dan map()

5. Halaman Project:
   - Data project disimpan dalam file terpisah di folder data
   - Gunakan array of objects
   - Render menggunakan .map()
   - Tampilkan card project berisi:
     * Gambar project
     * Nama project
     * Deskripsi
     * Tombol demo/video
   - Kategori project:
     A. Tahfidz (2 card)
     B. Bahasa Inggris (3 card)
     C. IT (3 card)

6. Halaman Contact:
   - Form Nama
   - Form Email
   - Form Pesan
   - Gunakan useState
   - Simpan data ke localStorage
   - Ketika halaman direfresh data tidak hilang
   - Tambahkan fitur Guest Book sederhana yang menampilkan pesan yang tersimpan

7. Desain:
   - Modern
   - Responsive untuk HP dan Desktop
   - Navbar aktif sesuai halaman
   - Footer sederhana
   - Dark Mode dan Light Mode menggunakan React State dan localStorage

8. Data project jangan mengambil dari API.
   Semua data harus hardcode dalam array object.

9. Buatkan seluruh file:
   - App.jsx
   - main.jsx
   - Semua halaman
   - Semua komponen
   - Semua CSS
   - Data project
   - Routing lengkap

10. Setelah selesai tampilkan struktur folder lengkap dan langkah menjalankan project:
    npm install
    npm install react-router-dom
    npm run dev

Pastikan tidak ada error dan kode siap digunakan.

Nama: Muhammad Emil Fikar

Skill:
- HTML
- CSS
- JavaScript
- React
- Git & GitHub

Project Tahfidz:
- Card 1 (video kosong)
- Card 2 (video kosong)

Project Bahasa Inggris:
- Card 1 (link kosong)
- Card 2 (link kosong)
- Card 3 (link kosong)

Project IT:
- Card 1 (link kosong)
- Card 2 (link kosong)
- Card 3 (link kosong)