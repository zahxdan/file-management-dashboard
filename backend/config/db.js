// config/db.js
// Satu tempat tunggal untuk konfigurasi koneksi PostgreSQL (prinsip DRY).
// Semua file lain cukup require('../config/db') untuk pakai pool yang sama.

require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

pool.on('error', (err) => {
  console.error('Kesalahan tak terduga pada koneksi PostgreSQL:', err);
});

module.exports = pool;
