// components/FileList.js
// Menampilkan tabel file. Menerima data & handler dari parent (App.js) via props,
// sehingga komponen ini "dumb"/presentational -> mudah diuji dan dipakai ulang.

import React from 'react';
import StatusBadge from './StatusBadge';
import { formatFileSize, formatDate } from '../utils/formatters';

function FileList({ files, onDelete, deletingId }) {
  if (files.length === 0) {
    return <p className="empty-state">Tidak ada file yang ditemukan.</p>;
  }

  return (
    <table className="file-table">
      <thead>
        <tr>
          <th>Nama File</th>
          <th>Ukuran</th>
          <th>Status</th>
          <th>Tanggal Diunggah</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody>
        {files.map((file) => (
          <tr key={file.id}>
            <td>
              {/* Link langsung ke file fisik yang disajikan lewat /uploads */}
              <a
                href={`${process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000'}/uploads/${file.stored_name}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {file.original_name}
              </a>
            </td>
            <td>{formatFileSize(file.size_bytes)}</td>
            <td><StatusBadge status={file.status} /></td>
            <td>{formatDate(file.uploaded_at)}</td>
            <td>
              <button
                className="delete-btn"
                onClick={() => onDelete(file.id)}
                disabled={deletingId === file.id}
              >
                {deletingId === file.id ? 'Menghapus...' : 'Hapus'}
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default FileList;
