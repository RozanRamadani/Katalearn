import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Lock, CreditCard, Bell, Globe, ChevronRight } from 'lucide-react';

const accountItems = [
  { icon: User, label: 'Edit Profil' },
  { icon: Lock, label: 'Ganti Password' },
  { icon: CreditCard, label: 'Metode Pembayaran' },
];
const prefItems = [
  { icon: Bell, label: 'Notifikasi' },
  { icon: Globe, label: 'Bahasa' },
];

const Pengaturan: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-surface pb-20 lg:pb-8 page-enter">
      <div className="flex items-center justify-between px-4 md:px-8 py-3 bg-white border-b border-border/30 max-w-3xl mx-auto">
        <button onClick={() => navigate(-1)} className="p-1"><ArrowLeft size={22} /></button>
        <h1 className="font-heading font-semibold text-base">Pengaturan</h1>
        <div className="w-8" />
      </div>
      <div className="max-w-3xl mx-auto px-5 md:px-8 pt-6">
        <p className="text-xs text-accent font-semibold uppercase tracking-wider mb-3">Akun</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {accountItems.map((item) => (
            <button key={item.label} className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm card-hover text-left">
              <item.icon size={20} className="text-text-secondary" />
              <span className="flex-1 font-medium text-sm">{item.label}</span>
              <ChevronRight size={18} className="text-text-muted" />
            </button>
          ))}
        </div>

        <p className="text-xs text-accent font-semibold uppercase tracking-wider mb-3 mt-6">Preferensi</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {prefItems.map((item) => (
            <button key={item.label} className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm card-hover text-left">
              <item.icon size={20} className="text-text-secondary" />
              <span className="flex-1 font-medium text-sm">{item.label}</span>
              <ChevronRight size={18} className="text-text-muted" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pengaturan;
