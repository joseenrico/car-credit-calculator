import React from 'react';
import { formatRupiah, formatTahun } from '../../utils/formatters';

const InfoBox = ({ formData, calculations, kontrakNo }) => {
  const { hasValidInput, dpAmount, angsuranPerBulan, bungaTahunan } = calculations;
  const { nama, hargaMobil, dpPersen, tenor } = formData;
  if (!hasValidInput) {
    return (
      <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mt-6 rounded-lg">
        <p className="text-sm text-gray-700">
          <strong>Contoh Kasus:</strong> Dengan harga mobil Rp 240.000.000, DP 20% (Rp 48.000.000), 
          tenor 18 bulan, dan bunga 14% flat per tahun, angsuran per bulan adalah <strong>Rp 12.906.667</strong> {" "} 
          (sudah termasuk bunga).
        </p>
      </div>
    );
  }
  return (
    <div className="bg-green-50 border-l-4 border-green-600 p-4 mt-6 rounded-lg">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm text-gray-700 mb-2">
            <strong>Kontrak {nama}:</strong> Dengan harga mobil {formatRupiah(hargaMobil)}, 
            DP {dpPersen}% ({formatRupiah(dpAmount)}), tenor {tenor} bulan ({formatTahun(tenor)}), 
            dan bunga {bungaTahunan}% flat per tahun.
          </p>
          <p className="text-sm text-gray-700">
            Angsuran per bulan adalah <strong className="text-green-700">{formatRupiah(angsuranPerBulan)}</strong>{" "}
            (sudah termasuk bunga).
          </p>
        </div>
        <div className="bg-white px-3 py-2 rounded-lg border border-green-200 min-w-32 text-center">
          <p className="text-xs text-gray-500">KONTRAK NO</p>
          <p className="text-sm font-bold text-green-700">{kontrakNo}</p>
        </div>
      </div>
    </div>
  );
};

export default InfoBox;