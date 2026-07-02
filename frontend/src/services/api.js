// services/api.js
// Satu lapisan tunggal untuk semua panggilan HTTP ke backend (prinsip DRY).
// Komponen React tidak perlu tahu detail axios/endpoint, cukup panggil fungsi ini.

import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({ baseURL: API_BASE_URL });

// Ambil daftar file, opsional dengan kata kunci pencarian
export const fetchFiles = async (search = '') => {
  const response = await apiClient.get('/files', { params: { search } });
  return response.data;
};

// Upload file baru (multipart/form-data)
export const uploadFile = async (file, status = 'Draft') => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('status', status);

  const response = await apiClient.post('/files', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

// Hapus file berdasarkan ID
export const deleteFile = async (id) => {
  const response = await apiClient.delete(`/files/${id}`);
  return response.data;
};

// Update status dokumen (Draft/Review/Approved/Rejected)
export const updateFileStatus = async (id, status) => {
  const response = await apiClient.patch(`/files/${id}/status`, { status });
  return response.data;
};
