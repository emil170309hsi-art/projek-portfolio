# Jurnal Vibecoding & Rekayasa Perangkat Lunak

Nama: Muhammad Emil Fikar

Kelas: SMA IT HSI IDN

Nama Proyek: Web Portofolio Personal

Link Vercel: [Isi dengan link deployment Vercel]

---

# 1. Definisi Stack & Arsitektur

Sebelum mulai membuat aplikasi, saya merencanakan struktur proyek agar mudah dikembangkan dan dipelihara.

### Stack yang Digunakan

* Framework: ReactJS + Vite
* Routing: react-router-dom
* Styling: CSS Murni (Vanilla CSS)
* State Management: useState dan useEffect
* Penyimpanan Data: localStorage
* AI Assistant: ChatGPT dan OpenCode

### Struktur Folder

```text
src/
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ProjectCard.jsx
│
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Project.jsx
│   └── Contact.jsx
│
├── data/
│   └── projects.js
│
├── styles/
│   ├── Navbar.css
│   ├── Footer.css
│   ├── Home.css
│   ├── About.css
│   ├── Project.css
│   └── Contact.css
│
├── App.jsx
└── main.jsx
```

### Alasan Pemisahan Komponen

Saya memisahkan komponen agar kode lebih terstruktur dan mudah digunakan kembali.

* Navbar dibuat terpisah karena digunakan di semua halaman.
* Footer dibuat terpisah agar mudah dikelola.
* ProjectCard dibuat terpisah agar dapat digunakan berulang untuk menampilkan banyak project menggunakan map().
* Data project disimpan pada folder data agar tidak bercampur dengan tampilan.

Dengan struktur tersebut, proyek menjadi lebih rapi dan mudah dikembangkan.

---

# 2. Strategi Prompting

### Prompt 1 (Fokus Logika dan State)

> "Buatkan halaman Contact menggunakan React dengan form nama, email, dan pesan. Gunakan useState dan simpan data ke localStorage agar data tetap tersimpan setelah halaman direfresh."

### Prompt 2 (Fokus UI dan Routing)

> "Buatkan website portofolio personal menggunakan React Router DOM dengan halaman Home, About, Project, dan Contact. Gunakan CSS murni dengan desain modern dan responsive."

### Hasil Evaluasi Prompt

AI berhasil membuat struktur dasar aplikasi dengan baik. Namun saya masih perlu melakukan beberapa penyesuaian seperti:

* Memperbaiki layout responsive.
* Menyesuaikan warna dark mode.
* Mengatur ulang struktur folder agar lebih rapi.
* Menyesuaikan data project sesuai kebutuhan.

Dari proses ini saya belajar bahwa prompt yang detail menghasilkan kode yang lebih sesuai dengan kebutuhan proyek.

---

# 3. Log Problem Solving

### Deskripsi Error / Bug

Saat halaman Contact direfresh, data pesan yang sudah diinput hilang sehingga guest book menjadi kosong kembali.

### Langkah Investigasi

Untuk menemukan penyebab masalah saya:

* Membaca pesan error pada browser.
* Memeriksa isi localStorage melalui Developer Tools.
* Menambahkan console.log() untuk melihat alur data.
* Mengecek penggunaan useEffect dan useState.

### Kolaborasi dengan AI

Saya meminta bantuan AI dengan prompt:

> "Perbaiki fitur guest book React agar data tersimpan di localStorage dan tetap muncul setelah halaman direfresh."

### Solusi Akhir

Masalah terjadi karena data hanya disimpan ke state React tetapi tidak dibaca kembali dari localStorage saat halaman dimuat.

Solusinya adalah menggunakan useEffect untuk mengambil data dari localStorage ketika komponen pertama kali dirender. Setelah itu data disimpan kembali setiap kali ada perubahan pesan.

Dengan cara tersebut data guest book tetap tersimpan meskipun browser direfresh.

---

4. Refleksi Pribadi

Setelah satu pekan mengerjakan proyek ini menggunakan metode Vibecoding, saya memahami bahwa AI bukan pengganti programmer, tetapi alat bantu untuk mempercepat proses pengembangan.

Sebagai developer, saya tetap harus menentukan:

* Struktur folder proyek.
* Fitur yang akan dibuat.
* Alur logika aplikasi.
* Cara menyelesaikan bug dan error.

AI membantu menghasilkan kode lebih cepat, tetapi saya tetap perlu memahami cara kerja React, routing, state, dan localStorage agar dapat memeriksa serta memperbaiki kode yang diberikan.

Dari proyek ini saya belajar bahwa kemampuan memberikan prompt yang jelas sangat penting karena kualitas hasil AI sangat dipengaruhi oleh kualitas instruksi yang diberikan oleh pengguna.
