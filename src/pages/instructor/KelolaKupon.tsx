import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, ToggleLeft, ToggleRight } from 'lucide-react';
import { coupons } from '../../data/mockData';

const KelolaKupon: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-surface pb-20 lg:pb-8 page-enter">
      <div className="flex items-center justify-between px-4 md:px-8 py-3 bg-white border-b border-border/30 max-w-4xl mx-auto">
        <button onClick={() => navigate(-1)} className="p-1"><ArrowLeft size={22} /></button>
        <h1 className="font-heading font-semibold text-base">Kelola Kupon</h1>
        <button className="w-8 h-8 bg-accent rounded-full flex items-center justify-center"><Plus size={16} className="text-white" /></button>
      </div>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-3 px-5 md:px-8 pt-5">
        {coupons.map((coupon, i) => (
          <div key={coupon.id} className="bg-white rounded-xl p-4 shadow-sm animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
            <div className="flex items-center justify-between mb-2">
              <span className="font-heading font-bold text-base text-primary">{coupon.code}</span>
              {coupon.active ? <ToggleRight size={28} className="text-success" /> : <ToggleLeft size={28} className="text-text-muted" />}
            </div>
            <p className="text-sm text-text-secondary">{coupon.type === 'percentage' ? `${coupon.discount}% diskon` : `Rp ${coupon.discount.toLocaleString()} diskon`}</p>
            <div className="flex items-center justify-between mt-2 text-xs text-text-muted">
              <span>{coupon.usageCount}/{coupon.usageLimit} digunakan</span>
              <span>Exp: {coupon.expiresAt}</span>
            </div>
            <div className="w-full h-1.5 bg-surface-input rounded-full mt-2 overflow-hidden">
              <div className="h-full bg-primary rounded-full" style={{ width: `${(coupon.usageCount / coupon.usageLimit) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KelolaKupon;
