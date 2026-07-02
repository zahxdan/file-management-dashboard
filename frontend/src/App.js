// App.js
// Komponen "smart" utama: menyimpan state, memanggil API, dan mengoper data+handler
// ke komponen presentational (FileList, FileUpload, SearchBar).

import React, { useState, useEffect, useCallback } from 'react';
import FileList from './components/FileList';
import FileUpload from './components/FileUpload';
import SearchBar from './components/SearchBar';
import { fetchFiles, deleteFile as deleteFileApi } from './services/api';
import './App.css';

function App() {
  const [files, setFiles] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');

  // useCallback agar fungsi tidak dibuat ulang tiap render -> aman dipakai di dependency useEffect
  const loadFiles = useCallback(async (search) => {
    setIsLoading(true);
    setError('');
    try {
      const data = await fetchFiles(search);
      setFiles(data);
    } catch (err) {
      setError('Gagal memuat daftar file dari server.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Debounce sederhana: tunggu 400ms setelah user berhenti mengetik sebelum fetch ke server
  useEffect(() => {
    const timer = setTimeout(() => {
      loadFiles(searchTerm);
    }, 400);

    return () => clearTimeout(timer);
  }, [searchTerm, loadFiles]);

  // Tambahkan file baru ke state langsung tanpa fetch ulang seluruh daftar (optimistic update)
  const handleUploadSuccess = (newFile) => {
    setFiles((prev) => [newFile, ...prev]);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Yakin ingin menghapus file ini?')) return;

    setDeletingId(id);
    try {
      await deleteFileApi(id);
      setFiles((prev) => prev.filter((f) => f.id !== id));
    } catch (err) {
      setError('Gagal menghapus file.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="app-container">
      <header>
        <h1>File Management Dashboard</h1>
      </header>

      <section className="toolbar">
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
        <FileUpload onUploadSuccess={handleUploadSuccess} />
      </section>

      {error && <p className="error-text">{error}</p>}

      {isLoading ? (
        <p>Memuat data...</p>
      ) : (
        <FileList files={files} onDelete={handleDelete} deletingId={deletingId} />
      )}
    </div>
  );
}

export default App;
