// components/FileUpload.js
// Bertanggung jawab hanya untuk memilih file & memicu proses upload.
// Tidak menyimpan daftar file (itu tanggung jawab App.js/FileList.js) -> single responsibility.

import React, { useState, useRef } from 'react';
import { uploadFile } from '../services/api';

function FileUpload({ onUploadSuccess }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0] || null);
    setError('');
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError('Pilih file terlebih dahulu.');
      return;
    }

    setIsUploading(true);
    setError('');

    try {
      const newFile = await uploadFile(selectedFile);
      onUploadSuccess(newFile); // Beri tahu parent agar tabel ter-update tanpa perlu fetch ulang semua data

      // Reset input setelah berhasil
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal mengunggah file.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="file-upload">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        disabled={isUploading}
      />
      <button onClick={handleUpload} disabled={isUploading || !selectedFile}>
        {isUploading ? 'Mengunggah...' : 'Upload File'}
      </button>
      {error && <p className="error-text">{error}</p>}
    </div>
  );
}

export default FileUpload;
