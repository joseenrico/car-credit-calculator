import React from 'react';
import { useCarLoanCalculator } from './hooks/useCarLoanCalculator';
import Header from './components/layout/Header';
import InputPanel from './components/calculator/InputPanel';
import ResultPanel from './components/calculator/ResultPanel';
import InfoBox from './components/calculator/InfoBox';

export default function CarLoanCalculator() {
  const { formData, kontrakNo, counter, updateFormData, generateNewKontrak, calculations } = useCarLoanCalculator();
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        <Header />
        <div className="grid lg:grid-cols-2 gap-6">
          <InputPanel 
            formData={formData}
            kontrakNo={kontrakNo}
            counter={counter}
            updateFormData={updateFormData}
            generateNewKontrak={generateNewKontrak}
            calculations={calculations}
          />
          <ResultPanel 
            formData={formData}
            kontrakNo={kontrakNo}
            calculations={calculations}
          />
        </div>
        <InfoBox 
          formData={formData} 
          calculations={calculations} 
          kontrakNo={kontrakNo} 
        />
      </div>
    </div>
  );
}