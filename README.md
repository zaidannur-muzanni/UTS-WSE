# 👥 UTS — RESTful API Members (Express.js)  
Topik: CRUD RESTful API (Complete with 7 RESTful Principles)  
Mata Kuliah: Web Service Engineering  
Dosen Pengampu: Muhayat, M.IT  

---

## 🎯 Tujuan Ujian
1. Menerapkan 7 Prinsip RESTful API pada proyek Express.js.  
2. Mengimplementasikan operasi CRUD lengkap (GET, POST, PUT, DELETE).  
3. Menerapkan validasi input dan penanganan error sesuai standar REST.  
4. Menyusun struktur proyek modular dan mudah dibaca.  
5. Menyediakan endpoint dokumentasi `/api/info` berisi identitas pengembang.  

---

## ⚙️ Tools yang Digunakan
- Node.js 18+ & npm  
- Express.js  
- VS Code  
- Nodemon (untuk development)  
- Postman (pengujian API)  

---

## 🧱 Struktur Folder Project
UTS-WSE-230104040225/
├─ package.json
├─ README.md
├─ app.js
├─ routes/
│   └─ memberRoutes.js
├─ controllers/
│   └─ memberController.js
├─ data/
│   └─ members.js
└─ screenshots/

---

## 🧠 Konsep Arsitektur Singkat
1. Client (Postman) mengirim request HTTP ke server.  
2. Express.js Server (app.js) menerima request dan meneruskannya ke router.  
3. Router (memberRoutes.js) mendefinisikan semua endpoint RESTful `/api/members`.  
4. Controller (memberController.js) berisi logika CRUD, validasi, dan respon JSON.  
5. Data Layer (members.js) menyimpan data dummy tanpa database.  
6. Endpoint `/api/info` menampilkan metadata API.  

---

## 🧮 7 RESTful Principles
No | Prinsip | Implementasi
-- | -------- | -------------
1 | Resource-Oriented URI | /api/members (kata benda jamak)
2 | Proper HTTP Methods | GET, POST, PUT, DELETE
3 | Stateless Communication | Tidak ada session; setiap request berdiri sendiri
4 | Consistent Status Codes | 200, 201, 204, 400, 404 digunakan sesuai kondisi
5 | JSON Representation | Semua response dalam format JSON rapi
6 | Validation & Error Handling | Field kosong → error 400 Bad Request
7 | Discoverability | Endpoint /api/info memberikan informasi API

---

## 👥 Daftar Endpoint RESTful API
No | Endpoint | Method | Deskripsi | Status Code | Body Contoh
-- | -------- | ------- | ---------- | ------------ | -------------
1 | /api/members | GET | Ambil semua anggota | 200 | –
2 | /api/members/:id | GET | Ambil anggota berdasarkan ID | 200 / 404 | –
3 | /api/members | POST | Tambah anggota baru | 201 / 400 | { "name": "Naila Rahma", "role": "Treasurer", "joinedAt": "2024-05-01" }
4 | /api/members/:id | PUT | Update anggota | 200 / 400 / 404 | { "name": "Zaidannur", "role": "Developer", "joinedAt": "2024-02-10" }
5 | /api/members/:id | DELETE | Hapus anggota | 204 / 404 | –
6 | /api/info | GET | Tampilkan identitas API | 200 | –

---

## ⚠️ Validasi Input (Wajib)
Field | Syarat | Respon Error
------|---------|--------------
name | Tidak boleh kosong | { "status": "fail", "message": "Field 'name' wajib diisi" }
role | Tidak boleh kosong | { "status": "fail", "message": "Field 'role' wajib diisi" }
joinedAt | Tidak boleh kosong | { "status": "fail", "message": "Field 'joinedAt' wajib diisi" }

---

## 🧩 Rubrik Penilaian UTS
No | Aspek | Bobot
-- | ------ | ------
1 | CRUD Lengkap | 25%
2 | Status Code & Validasi | 15%
3 | Struktur & Modularitas | 15%
4 | Penerapan 7 RESTful Principles | 25%
5 | Dokumentasi & Screenshot | 10%
6 | Kerapian & Konsistensi | 10%
TOTAL |  | 100%

---

## ✅ Checklist UTS
Komponen | Status
----------|--------
CRUD Lengkap Berjalan | ✓
Validasi Input & Error Handling | ✓
Status Code Konsisten | ✓
Response JSON Rapi | ✓
Endpoint /api/info Aktif | ✓
Struktur Folder Sesuai Template | ✓
Screenshot Uji CRUD Lengkap | ✓
7 RESTful Principles Diterapkan | ✓

---

👨‍💻 Dikembangkan oleh: **Zaidannur Muzanni (230104040225)**  
🎓 Program Studi: Teknologi Informasi – UIN Antasari Banjarmasin  
📆 UTS Web Service Engineering – Semester Ganjil 2025/2026