# File Management Dashboard

## Cara Menjalankan

### 1. Database (PostgreSQL)
```bash
createdb file_dashboard
psql -d file_dashboard -f backend/sql/schema.sql
```

### 2. Backend
```bash
cd backend
cp .env.example .env   # lalu sesuaikan kredensial database
npm install
npm run dev             # jalan di http://localhost:5000
```

### 3. Frontend
```bash
cd frontend
npm install
npm start                # jalan di http://localhost:3000
```

Frontend akan otomatis memanggil backend di `http://localhost:5000/api`
(bisa diubah lewat env var `REACT_APP_API_URL`).

## Struktur Endpoint API

| Method | Endpoint                | Deskripsi                          |
|--------|--------------------------|-------------------------------------|
| GET    | /api/files?search=       | Ambil daftar file (opsional cari)   |
| POST   | /api/files                | Upload file baru (form-data: file)  |
| DELETE | /api/files/:id            | Hapus file                          |
| PATCH  | /api/files/:id/status     | Ubah status dokumen                 |
