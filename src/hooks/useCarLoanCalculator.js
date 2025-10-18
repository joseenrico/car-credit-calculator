import { useState, useMemo, useEffect } from 'react';

export const useCarLoanCalculator = () => {
  const [formData, setFormData] = useState({
    hargaMobil: 0,
    dpPersen: 0,
    tenor: 0,
    nama: ''
  });

  const [kontrakNo, setKontrakNo] = useState('AGR00001');
  const [counter, setCounter] = useState(1);

  useEffect(() => {
    const savedCounter = localStorage.getItem('kontrakCounter');
    const savedKontrakNo = localStorage.getItem('lastKontrakNo');
    if (savedCounter && savedKontrakNo) {
      setCounter(parseInt(savedCounter));
      setKontrakNo(savedKontrakNo);
    }
  }, []);

  const updateFormData = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: field === 'nama' ? value : (value === '' || value === '0' ? 0 : Number(value))
    }));
  };

  const generateNextKontrakNo = () => {
    const nextCounter = counter + 1;
    const nextKontrakNo = `AGR${nextCounter.toString().padStart(5, '0')}`;
    setCounter(nextCounter);
    setKontrakNo(nextKontrakNo);
    localStorage.setItem('kontrakCounter', nextCounter.toString());
    localStorage.setItem('lastKontrakNo', nextKontrakNo);
    return nextKontrakNo;
  };

  const generateNewKontrak = () => {
    const newKontrakNo = generateNextKontrakNo();
    setFormData({
      hargaMobil: 0,
      dpPersen: 0,
      tenor: 0,
      nama: ''
    });
    return newKontrakNo;
  };

  const calculations = useMemo(() => {
    const { hargaMobil, dpPersen, tenor, nama } = formData;
    const dpAmount = (dpPersen / 100) * hargaMobil;
    const pokokPinjaman = hargaMobil - dpAmount;
    let bungaTahunan = 0;
    if (tenor > 0) {
      if (tenor <= 12) {
        bungaTahunan = 12;
      } else if (tenor > 12 && tenor <= 24) {
        bungaTahunan = 14;
      } else {
        bungaTahunan = 16.5;
      }
    }
    
    const bungaFlat = (bungaTahunan / 100) * pokokPinjaman * (tenor / 12);
    const totalPinjaman = pokokPinjaman + bungaFlat;
    const angsuranPerBulan = tenor > 0 ? Math.round(totalPinjaman / tenor) : 0;
    const hasValidInput = hargaMobil > 0 && dpPersen > 0 && tenor > 0 && nama.trim() !== '';
    const angsuranSchedule = [];
    if (hasValidInput) {
      const today = new Date();
      for (let i = 1; i <= tenor; i++) {
        const dueDate = new Date(today);
        dueDate.setMonth(today.getMonth() + i);
        dueDate.setDate(25);
        angsuranSchedule.push({
          angsuranKe: i,
          angsuranPerBulan: angsuranPerBulan,
          tanggalJatuhTempo: dueDate.toISOString().split('T')[0]
        });
      }
    }

    return {
      dpAmount,
      pokokPinjaman,
      bungaTahunan,
      bungaFlat,
      totalPinjaman,
      angsuranPerBulan,
      hasValidInput,
      angsuranSchedule
    };
  }, [formData]);

  return {
    formData,
    kontrakNo,
    counter,
    updateFormData,
    generateNewKontrak,
    calculations
  };
};