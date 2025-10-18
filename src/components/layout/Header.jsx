import React from 'react';
import { Calculator } from 'lucide-react';

const Header = () => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="bg-indigo-600 p-3 rounded-lg">
          <Calculator className="text-white" size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-800">PT. Inovasi Mitra Sejati Finance</h1>
          <p className="text-gray-600">Kalkulator Angsuran Kredit Mobil IMS</p>
        </div>
      </div>
    </div>
  );
};

export default Header;