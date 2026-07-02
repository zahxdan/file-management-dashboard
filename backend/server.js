// server.js
// Entry point aplikasi: hanya bertugas menyiapkan Express app dan menyalakan server.

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const fileRoutes = require('./routes/fileRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// --- Middleware global ---
app.use(cors());
app.use(express.json());

// Sajikan file yang sudah diunggah agar bisa diunduh/dilihat langsung via URL
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// --- Routes ---
app.use('/api/files', fileRoutes);

// Health check sederhana
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'File Management Dashboard API berjalan.' });
});

// --- Error handler global (menangkap error Multer & lainnya) ---
app.use((err, req, res, next) => {
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ message: 'Ukuran file melebihi batas maksimum.' });
  }
  console.error(err);
  res.status(500).json({ message: 'Terjadi kesalahan pada server.' });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
