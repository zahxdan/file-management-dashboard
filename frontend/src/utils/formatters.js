// utils/formatters.js
// Fungsi murni (pure function) untuk format tampilan, dipisah agar bisa dipakai ulang
// di komponen manapun tanpa duplikasi logika (DRY).

// Konversi ukuran file dari bytes ke KB/MB yang mudah dibaca
export const formatFileSize = (bytes) => {
  if (!bytes || bytes === 0) return '0 KB';

  const KB = 1024;
  const MB = KB * 1024;

  if (bytes >= MB) {
    return `${(bytes / MB).toFixed(2)} MB`;
  }
  return `${(bytes / KB).toFixed(2)} KB`;
};

// Format tanggal upload menjadi format lokal Indonesia yang enak dibaca
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};
