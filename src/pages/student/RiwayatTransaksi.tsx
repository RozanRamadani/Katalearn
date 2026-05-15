import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { transactions } from '../../data/mockData';
import { formatCurrency } from '../../utils/format';

const statusColor: Record<string, string> = {
  completed: 'bg-success/10 text-success', pending: 'bg-warning/10 text-warning',
  failed: 'bg-error/10 text-error', refunded: 'bg-primary/10 text-primary',
};
const statusLabel: Record<string, string> = {
  completed: 'Berhasil', pending: 'Menunggu', failed: 'Gagal', refunded: 'Dikembalikan',
};

const RiwayatTransaksi: React.FC = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState('all');
  const filtered = tab === 'all' ? transactions : transactions.filter((t) => t.status === tab);

  return (
    <div className="min-h-screen bg-surface pb-20 lg:pb-8 page-enter">
      <div className="flex items-center justify-between px-4 md:px-8 py-3 bg-white border-b border-border/30 max-w-4xl mx-auto">
        <button onClick={() => navigate(-1)} className="p-1"><ArrowLeft size={22} /></button>
        <h1 className="font-heading font-semibold text-base">Riwayat Transaksi</h1>
        <div className="w-8" />
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="flex gap-2 px-5 md:px-8 pt-5 overflow-x-auto scrollbar-hide">
          {['all', 'completed', 'pending'].map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${tab === t ? 'bg-primary text-white' : 'bg-white text-text-secondary border border-border'}`}>
              {t === 'all' ? 'Semua' : t === 'completed' ? 'Berhasil' : 'Menunggu'}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 px-5 md:px-8 mt-4">
          {filtered.map((tx, index) => (
            <div key={tx.id} className="bg-white rounded-xl p-4 shadow-sm animate-fade-in" style={{ animationDelay: `${index * 0.05}s` }}>
              <div className="flex gap-3">
                <img src={tx.courseThumbnail} alt={tx.courseTitle} className="w-16 md:w-20 h-14 md:h-16 rounded-lg object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm text-text-primary leading-tight">{tx.courseTitle}</h3>
                  <p className="text-xs text-text-muted mt-0.5">{tx.date}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-accent font-bold text-sm">{formatCurrency(tx.amount)}</span>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColor[tx.status]}`}>{statusLabel[tx.status]}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {filtered.length === 0 && <div className="text-center py-16"><p className="text-text-muted text-sm">Tidak ada transaksi</p></div>}
      </div>
    </div>
  );
};

export default RiwayatTransaksi;
