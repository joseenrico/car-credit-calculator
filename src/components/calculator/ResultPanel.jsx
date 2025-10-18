import React, { useState } from 'react';
import { TrendingUp, Calendar, ChevronDown, ChevronUp } from 'lucide-react';
import ResultCard from '../common/ResultCard';
import { formatRupiah, formatTahun } from '../../utils/formatters';

const ResultPanel = ({ formData, kontrakNo, calculations }) => {
  const { hasValidInput, dpAmount, pokokPinjaman, bungaTahunan, bungaFlat, totalPinjaman, angsuranPerBulan, angsuranSchedule } = calculations;
  const { hargaMobil, dpPersen, tenor, nama } = formData;
  const [showAllAngsuran, setShowAllAngsuran] = useState(false);
  const itemsToShow = showAllAngsuran ? angsuranSchedule.length : 5;

  const resultCards = [
    {
      title: 'Harga Mobil (OTR)',
      value: formatRupiah(hargaMobil > 0 ? hargaMobil : 0),
      gradientFrom: 'from-indigo-50',
      gradientTo: 'to-blue-50',
      borderColor: 'border-indigo-600'
    },
    {
      title: `Down Payment (${dpPersen > 0 ? `${dpPersen}%` : '0%'})`,
      value: formatRupiah(dpPersen > 0 ? dpAmount : 0),
      gradientFrom: 'from-orange-50',
      gradientTo: 'to-red-50',
      borderColor: 'border-orange-600'
    },
    {
      title: 'Pokok Pinjaman',
      value: formatRupiah(hargaMobil > 0 && dpPersen > 0 ? pokokPinjaman : 0),
      gradientFrom: 'from-purple-50',
      gradientTo: 'to-pink-50',
      borderColor: 'border-purple-600'
    },
    {
      title: `Bunga (${bungaTahunan}%)`,
      value: formatRupiah(hasValidInput ? bungaFlat : 0),
      gradientFrom: 'from-yellow-50',
      gradientTo: 'to-amber-50',
      borderColor: 'border-yellow-600'
    },
    {
      title: 'Total Pinjaman',
      value: formatRupiah(hasValidInput ? totalPinjaman : 0),
      gradientFrom: 'from-teal-50',
      gradientTo: 'to-cyan-50',
      borderColor: 'border-teal-600'
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 h-fit">
      <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <TrendingUp size={24} className="text-green-600" />
        Hasil Perhitungan
      </h2>
      <div className="space-y-4 mb-6">
        {resultCards.map((card, index) => (
          <ResultCard key={index} {...card} />
        ))}
        <div className={`p-6 rounded-xl border-2 shadow-md ${
          hasValidInput 
            ? 'bg-gradient-to-r from-green-100 to-emerald-100 border-green-600' 
            : 'bg-gradient-to-r from-gray-100 to-gray-200 border-gray-400'
        }`}>
          <p className="text-sm text-gray-700 mb-2 font-semibold">
            💰 Angsuran per Bulan
          </p>
          <p className={`text-4xl font-bold ${
            hasValidInput ? 'text-green-700' : 'text-gray-600'
          }`}>
            {hasValidInput ? formatRupiah(angsuranPerBulan) : 'Rp 0'}
          </p>
          <p className="text-xs text-gray-600 mt-2">
            {hasValidInput 
              ? `Untuk ${tenor} bulan (${formatTahun(tenor)}) dengan bunga ${bungaTahunan}%` 
              : 'Masukkan data kredit untuk melihat hasil'
            }
          </p>
        </div>
      </div>
      {hasValidInput && (
        <div className="mt-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Calendar size={20} className="text-blue-600" />
            Jadwal Angsuran
          </h3>
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-semibold">KONTRAK_NO:</span> {kontrakNo}
              </div>
              <div>
                <span className="font-semibold">CLIENT NAME:</span> {nama}
              </div>
              <div>
                <span className="font-semibold">OTR:</span> {formatRupiah(hargaMobil)}
              </div>
              <div>
                <span className="font-semibold">TENOR:</span> {tenor} bulan
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 px-3 py-2 text-left">ANGSURAN_KE</th>
                  <th className="border border-gray-300 px-3 py-2 text-left">ANGSURAN_PER_BULAN</th>
                  <th className="border border-gray-300 px-3 py-2 text-left">TANGGAL_JATUH_TEMPO</th>
                </tr>
              </thead>
              <tbody>
                {angsuranSchedule.slice(0, itemsToShow).map((item, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="border border-gray-300 px-3 py-2">{item.angsuranKe}</td>
                    <td className="border border-gray-300 px-3 py-2">{formatRupiah(item.angsuranPerBulan)}</td>
                    <td className="border border-gray-300 px-3 py-2">{item.tanggalJatuhTempo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {angsuranSchedule.length > 5 && (
            <div className="flex justify-center mt-4">
                            <div
                onClick={() => setShowAllAngsuran(!showAllAngsuran)}
                className="flex items-center gap-2 text-indigo-600 cursor-pointer select-none"
                >
                {showAllAngsuran ? (
                    <>
                    <ChevronUp size={16} />
                    <span>Tampilkan Lebih Sedikit</span>
                    </>
                ) : (
                    <>
                    <ChevronDown size={16} />
                    <span>Tampilkan Semua ({angsuranSchedule.length} angsuran)</span>
                    </>
                )}
                </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ResultPanel;