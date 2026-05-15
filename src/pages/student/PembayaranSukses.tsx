import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const PembayaranSukses: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-8 page-enter">
      <div className="animate-fade-in flex flex-col items-center text-center max-w-md">
        <div className="w-20 h-20 md:w-24 md:h-24 bg-success/10 rounded-full flex items-center justify-center mb-6">
          <CheckCircle size={48} className="text-success md:w-14 md:h-14" />
        </div>
        <h1 className="font-heading text-2xl md:text-3xl font-bold text-text-primary">Pembayaran Berhasil!</h1>
        <p className="text-text-secondary text-sm md:text-base mt-2">
          Selamat! Kursus Anda sudah bisa diakses sekarang.
        </p>
        <button onClick={() => navigate('/student/kursus-saya')}
          className="w-full max-w-xs py-4 bg-primary text-white font-semibold rounded-xl mt-8 hover:bg-primary-dark active:scale-[0.98] transition-all">
          Mulai Belajar
        </button>
        <button onClick={() => navigate('/student')} className="mt-3 text-sm text-text-secondary font-medium hover:text-text-primary transition-colors">
          Kembali ke Beranda
        </button>
      </div>
    </div>
  );
};

export default PembayaranSukses;
