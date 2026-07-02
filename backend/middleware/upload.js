// middleware/upload.js
// Konfigurasi Multer terpusat: penyimpanan disk + validasi ukuran/nama file.
// Dipisah jadi middleware sendiri agar routes tetap bersih (single responsibility).

const multer = require('multer');
const path = require('path');
const crypto = require('crypto');
const fs = require('fs');

const UPLOAD_DIR = path.join(__dirname, '..', 'uploads');

// Pastikan folder uploads ada saat server pertama kali jalan
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (req, file, cb) => {
    // Generate nama unik agar tidak ada bentrok antar file dengan nama sama,
    // tapi nama asli tetap disimpan terpisah di database (original_name).
    const uniqueSuffix = crypto.randomBytes(8).toString('hex');
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${uniqueSuffix}${ext}`);
  },
});

const MAX_UPLOAD_SIZE = Number(process.env.MAX_UPLOAD_SIZE) || 20 * 1024 * 1024; // default 20MB

const upload = multer({
  storage,
  limits: { fileSize: MAX_UPLOAD_SIZE },
});

module.exports = { upload, UPLOAD_DIR };
