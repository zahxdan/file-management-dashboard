// routes/fileRoutes.js
// Hanya berisi definisi endpoint -> controller. Tidak ada logika bisnis di sini.

const express = require('express');
const router = express.Router();

const { upload } = require('../middleware/upload');
const {
  getAllFiles,
  uploadFile,
  deleteFile,
  updateFileStatus,
} = require('../controllers/fileController');

router.get('/', getAllFiles);                        // GET    /api/files?search=...
router.post('/', upload.single('file'), uploadFile);  // POST   /api/files  (field form-data: "file")
router.delete('/:id', deleteFile);                    // DELETE /api/files/:id
router.patch('/:id/status', updateFileStatus);        // PATCH  /api/files/:id/status

module.exports = router;
