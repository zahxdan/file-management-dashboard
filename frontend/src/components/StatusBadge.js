// components/StatusBadge.js
// Komponen kecil & reusable untuk menampilkan status dengan warna berbeda.
// Dipisah dari FileList agar FileList tidak terlalu "gemuk" (single responsibility).

import React from 'react';

// Peta warna per status, satu sumber kebenaran (DRY) dipakai oleh style inline di bawah
const STATUS_COLORS = {
  Draft: '#9e9e9e',
  Review: '#f0ad4e',
  Approved: '#4caf50',
  Rejected: '#e53935',
};

function StatusBadge({ status }) {
  const color = STATUS_COLORS[status] || STATUS_COLORS.Draft;

  return (
    <span
      style={{
        backgroundColor: `${color}20`,
        color,
        border: `1px solid ${color}`,
        borderRadius: '12px',
        padding: '2px 10px',
        fontSize: '0.8rem',
        fontWeight: 600,
      }}
    >
      {status}
    </span>
  );
}

export default StatusBadge;
