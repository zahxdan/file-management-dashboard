// controllers/fileController.js
// Semua logika bisnis diletakkan di sini (bukan langsung di routes),
// supaya routes.js hanya berisi pemetaan endpoint -> handler (clean architecture).

const fs = require('fs');
const path = require('path');
const pool = require('../config/db');
const { UPLOAD_DIR } = require('../middleware/upload');

// GET /api/files - Ambil semua data file, mendukung query ?search=
const getAllFiles = async (req, res) => {
  try {
    const { search } = req.query;

    let query = 'SELECT * FROM files';
    const params = [];

    if (search) {
      query += ' WHERE original_name ILIKE $1';
      params.push(`%${search}%`);
    }

    query += ' ORDER BY uploaded_at DESC';

    const result = await pool.query(query, params);
    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Gagal mengambil daftar file:', error);
    res.status(500).json({ message: 'Gagal mengambil daftar file.' });
  }
};

// POST /api/files - Simpan metadata file baru setelah Multer selesai menyimpan fisik file
const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Tidak ada file yang diunggah.' });
    }

    const { originalname, filename, mimetype, size } = req.file;
    const status = req.body.status || 'Draft'; // default status jika tidak dikirim

    const query = `
      INSERT INTO files (original_name, stored_name, mime_type, size_bytes, status)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *`;

    const result = await pool.query(query, [originalname, filename, mimetype, size, status]);

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Gagal menyimpan metadata file:', error);
    res.status(500).json({ message: 'Gagal mengunggah file.' });
  }
};

// DELETE /api/files/:id - Hapus file dari database sekaligus dari disk server
const deleteFile = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query('SELECT stored_name FROM files WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'File tidak ditemukan.' });
    }

    const { stored_name } = result.rows[0];
    const filePath = path.join(UPLOAD_DIR, stored_name);

    // Hapus record di database dulu
    await pool.query('DELETE FROM files WHERE id = $1', [id]);

    // Baru hapus file fisik; jika file fisik sudah hilang, jangan gagalkan request
    fs.unlink(filePath, (err) => {
      if (err) console.warn(`File fisik tidak ditemukan saat dihapus: ${filePath}`);
    });

    res.status(200).json({ message: 'File berhasil dihapus.', id });
  } catch (error) {
    console.error('Gagal menghapus file:', error);
    res.status(500).json({ message: 'Gagal menghapus file.' });
  }
};

// PATCH /api/files/:id/status - Update status dokumen (Draft/Review/Approved/Rejected)
const updateFileStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const validStatuses = ['Draft', 'Review', 'Approved', 'Rejected'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ message: 'Status tidak valid.' });
  }

  try {
    const result = await pool.query(
      'UPDATE files SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'File tidak ditemukan.' });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error('Gagal memperbarui status file:', error);
    res.status(500).json({ message: 'Gagal memperbarui status file.' });
  }
};

module.exports = { getAllFiles, uploadFile, deleteFile, updateFileStatus };
