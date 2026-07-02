-- =====================================================
-- Skema Database: File Management Dashboard
-- =====================================================

-- Buat ENUM untuk status dokumen agar nilainya konsisten (bukan sekadar string bebas)
CREATE TYPE file_status AS ENUM ('Draft', 'Review', 'Approved', 'Rejected');

CREATE TABLE IF NOT EXISTS files (
    id                SERIAL PRIMARY KEY,
    original_name     VARCHAR(255) NOT NULL,           -- nama asli file saat diunggah
    stored_name       VARCHAR(255) NOT NULL UNIQUE,     -- nama unik di server (hindari bentrok nama)
    mime_type         VARCHAR(100),
    size_bytes         BIGINT NOT NULL,                  -- ukuran disimpan dalam bytes, dikonversi di frontend
    status            file_status NOT NULL DEFAULT 'Draft',
    uploaded_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index untuk mempercepat pencarian berdasarkan nama file
CREATE INDEX IF NOT EXISTS idx_files_original_name ON files (original_name);

-- Index untuk sorting berdasarkan tanggal upload (paling umum dipakai di dashboard)
CREATE INDEX IF NOT EXISTS idx_files_uploaded_at ON files (uploaded_at DESC);
