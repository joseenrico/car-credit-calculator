export const formatRupiah = (angka) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(angka);
};

export const formatTahun = (tenor) => {
  return tenor > 0 ? `${(tenor / 12).toFixed(1)} tahun` : '0 tahun';
};