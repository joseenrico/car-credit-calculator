import React from 'react';
import { Calculator, RefreshCw, Plus } from 'lucide-react';
import InputField from '../common/InputField';
import { formatRupiah, formatTahun } from '../../utils/formatters';

const InputPanel = ({ formData, kontrakNo, counter, updateFormData, generateNewKontrak, calculations }) => {
  const { bungaTahunan } = calculations;
  const { nama } = formData;
  const inputConfigs = [
    {
      field: 'nama',
      label: 'Nama Client',
      type: 'text',
      placeholder: 'Contoh: SUGUS',
    },
    {
      field: 'hargaMobil',
      label: 'Harga Mobil (OTR)',
      placeholder: 'Contoh: 240000000',
      helperText: formData.hargaMobil > 0 ? formatRupiah(formData.hargaMobil) : 'Rp 0'
    },
    {
      field: 'dpPersen',
      label: 'Down Payment (%)',
      placeholder: 'Contoh: 20',
      min: 0,
      max: 100,
      helperText: `Nominal DP: ${formatRupiah(calculations.dpAmount)}`
    },
    {
      field: 'tenor',
      label: 'Tenor (Bulan)',
      placeholder: 'Contoh: 18',
      min: 1,
      helperText: formData.tenor > 0 ? `${formatTahun(formData.tenor)} - Bunga: ${bungaTahunan}%` : '0 tahun - Bunga: 0%'
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 h-fit">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <Calculator size={24} className="text-indigo-600" />
          Input Credit Data
        </h2>
        <button
          onClick={generateNewKontrak}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
        >
          <Plus size={16} />
          Generate New Contract
        </button>
      </div>
      <div className="mb-6 p-4 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg border border-indigo-200">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm text-indigo-600 font-semibold">Contract Number</p>
            <p className="text-2xl font-bold text-indigo-800">{kontrakNo}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-indigo-600">CLIENT</p>
            <p className="text-lg font-bold text-indigo-800">
              {nama || <span className="text-gray-400">-</span>}
            </p>
          </div>
        </div>
        <div className="mt-2 pt-2 border-t border-indigo-200">
          <p className="text-xs text-indigo-500">
            Kontrak ke: <span className="font-semibold">{counter}</span> 
            {counter > 1 && <span className="ml-2">(Sebelumnya: {`AGR${(counter - 1).toString().padStart(5, '0')}`})</span>}
          </p>
        </div>
      </div>
      <div className="mb-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
        <h3 className="font-semibold text-blue-800 mb-2">Rules Bunga:</h3>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Tenor ≤ 12 bulan → Bunga 12%</li>
          <li>• Tenor 13-24 bulan → Bunga 14%</li>
          <li>• Tenor &gt; 24 bulan → Bunga 16.5%</li>
        </ul>
      </div>
      <div className="space-y-5">
        {inputConfigs.map((config) => (
          <InputField
            key={config.field}
            value={formData[config.field]}
            onChange={(e) => updateFormData(config.field, e.target.value)}
            {...config}
          />
        ))}
      </div>
    </div>
  );
};

export default InputPanel;