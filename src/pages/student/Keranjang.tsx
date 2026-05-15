import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { formatCurrency } from '../../utils/format';

const Keranjang: React.FC = () => {
  const navigate = useNavigate();
  const { items, removeFromCart, getSubtotal, getTax, getTotal, couponCode, setCouponCode, applyCoupon, appliedDiscount } = useCart();

  const handleApplyCoupon = () => {
    if (couponCode) {
      const success = applyCoupon(couponCode);
      if (!success) alert('Kode kupon tidak valid');
    }
  };

  return (
    <div className="min-h-screen bg-surface page-enter">
      <div className="flex items-center justify-between px-4 md:px-8 py-3 bg-white border-b border-border/30 max-w-6xl mx-auto">
        <button onClick={() => navigate(-1)} className="p-1"><ArrowLeft size={22} className="text-text-primary" /></button>
        <h1 className="font-heading font-semibold text-base md:text-lg">Keranjang Belanja</h1>
        <div className="w-8" />
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 px-5">
          <p className="text-text-muted text-sm">Keranjang belanja Anda kosong</p>
          <button onClick={() => navigate('/student/katalog')} className="mt-4 px-6 py-2.5 bg-accent text-white rounded-xl text-sm font-medium hover:bg-accent-dark transition-colors">
            Jelajahi Kursus
          </button>
        </div>
      ) : (
        <div className="max-w-6xl mx-auto px-5 md:px-8 pt-5 pb-32 lg:pb-8 lg:grid lg:grid-cols-3 lg:gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            {items.map((item) => (
              <div key={item.course.id} className="bg-white rounded-xl p-4 shadow-sm animate-fade-in">
                <div className="flex gap-3">
                  <img src={item.course.thumbnail} alt={item.course.title} className="w-24 md:w-32 h-20 md:h-24 rounded-lg object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <h3 className="font-semibold text-sm md:text-base text-text-primary leading-tight pr-2">{item.course.title}</h3>
                      <button onClick={() => removeFromCart(item.course.id)} className="text-text-muted hover:text-error shrink-0 transition-colors"><Trash2 size={18} /></button>
                    </div>
                    <p className="text-xs text-text-muted mt-1">{item.course.instructorName}</p>
                    <p className="text-accent font-bold text-sm mt-2">{formatCurrency(item.course.price)}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* Coupon - mobile */}
            <div className="bg-white rounded-xl p-4 shadow-sm lg:hidden">
              <h3 className="font-semibold text-sm mb-3">Kode Kupon</h3>
              <div className="flex gap-2">
                <input id="coupon-input" type="text" placeholder="Masukkan kode kupon" value={couponCode} onChange={(e) => setCouponCode(e.target.value)} className="flex-1 px-3 py-2.5 bg-surface-input rounded-lg text-sm outline-none" />
                <button id="apply-coupon-btn" onClick={handleApplyCoupon} className="px-4 py-2.5 border-2 border-accent text-accent rounded-lg text-sm font-semibold hover:bg-accent/5 transition-colors">Terapkan</button>
              </div>
            </div>
          </div>

          {/* Sidebar: Coupon + Summary */}
          <div className="lg:col-span-1">
            {/* Coupon - desktop */}
            <div className="hidden lg:block bg-white rounded-xl p-4 shadow-sm mb-4">
              <h3 className="font-semibold text-sm mb-3">Kode Kupon</h3>
              <div className="flex gap-2">
                <input type="text" placeholder="Masukkan kode kupon" value={couponCode} onChange={(e) => setCouponCode(e.target.value)} className="flex-1 px-3 py-2.5 bg-surface-input rounded-lg text-sm outline-none" />
                <button onClick={handleApplyCoupon} className="px-4 py-2.5 border-2 border-accent text-accent rounded-lg text-sm font-semibold hover:bg-accent/5 transition-colors">Terapkan</button>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-white rounded-xl p-4 shadow-sm mt-4 lg:mt-0 lg:sticky lg:top-4">
              <h3 className="font-semibold text-base mb-3">Ringkasan Belanja</h3>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-sm"><span className="text-text-secondary">Subtotal</span><span>{formatCurrency(getSubtotal())}</span></div>
                <div className="flex justify-between text-sm"><span className="text-text-secondary">Pajak (11%)</span><span>{formatCurrency(getTax())}</span></div>
                {appliedDiscount > 0 && (
                  <div className="flex justify-between text-sm"><span className="text-success">Diskon</span><span className="text-success">-{formatCurrency(appliedDiscount)}</span></div>
                )}
                <div className="border-t border-border pt-2 mt-1">
                  <div className="flex justify-between"><span className="font-bold">Total</span><span className="font-bold text-accent">{formatCurrency(getTotal())}</span></div>
                </div>
              </div>
              <button id="checkout-btn" onClick={() => navigate('/student/pembayaran')}
                className="w-full py-4 mt-4 bg-accent text-white font-semibold rounded-xl shadow-lg shadow-accent/30 hover:bg-accent-dark active:scale-[0.98] transition-all">
                Lanjut ke Pembayaran
              </button>
            </div>
          </div>

          {/* Fixed Checkout - mobile only */}
          <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-border p-4 z-40">
            <button onClick={() => navigate('/student/pembayaran')}
              className="w-full py-4 bg-accent text-white font-semibold rounded-xl shadow-lg shadow-accent/30 active:scale-[0.98] transition-all">
              Lanjut ke Pembayaran
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Keranjang;
