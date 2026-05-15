import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Wallet, Building2 } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { formatCurrency } from '../../utils/format';

const paymentMethods = [
  { id: 'va', name: 'Virtual Account', desc: 'BCA, Mandiri, BNI, BRI', icon: Building2 },
  { id: 'ewallet', name: 'E-Wallet', desc: 'GoPay, OVO, DANA, ShopeePay', icon: Wallet },
  { id: 'card', name: 'Kartu Kredit/Debit', desc: 'Visa, Mastercard', icon: CreditCard },
];

const Pembayaran: React.FC = () => {
  const navigate = useNavigate();
  const { getTotal, clearCart } = useCart();
  const [selectedMethod, setSelectedMethod] = useState('va');
  const [processing, setProcessing] = useState(false);

  const handlePay = async () => {
    setProcessing(true);
    setTimeout(() => { clearCart(); navigate('/student/pembayaran-sukses'); }, 1500);
  };

  return (
    <div className="min-h-screen bg-surface page-enter">
      <div className="flex items-center justify-between px-4 md:px-8 py-3 bg-white border-b border-border/30 max-w-3xl mx-auto">
        <button onClick={() => navigate(-1)} className="p-1"><ArrowLeft size={22} /></button>
        <h1 className="font-heading font-semibold text-base">Pembayaran</h1>
        <div className="w-8" />
      </div>

      <div className="max-w-3xl mx-auto px-5 md:px-8 pt-6 pb-32 lg:pb-8 lg:grid lg:grid-cols-2 lg:gap-6">
        <div>
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <p className="text-sm text-text-secondary font-medium">Total Pembayaran</p>
            <p className="text-3xl font-bold text-accent mt-1">{formatCurrency(getTotal())}</p>
          </div>

          <h2 className="font-heading font-bold text-base mt-6 mb-3">Metode Pembayaran</h2>
          <div className="flex flex-col gap-3">
            {paymentMethods.map((method) => (
              <button key={method.id} id={`payment-${method.id}`} onClick={() => setSelectedMethod(method.id)}
                className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${selectedMethod === method.id ? 'border-primary bg-primary/5' : 'border-border bg-white'}`}>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedMethod === method.id ? 'border-primary' : 'border-text-muted'}`}>
                  {selectedMethod === method.id && <div className="w-3 h-3 rounded-full bg-primary" />}
                </div>
                <method.icon size={22} className="text-text-secondary" />
                <div className="text-left">
                  <p className="font-semibold text-sm">{method.name}</p>
                  <p className="text-xs text-text-muted">{method.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Desktop pay button */}
        <div className="hidden lg:block">
          <div className="sticky top-4 bg-white rounded-xl p-6 shadow-sm border border-border">
            <h3 className="font-semibold text-base mb-4">Konfirmasi Pembayaran</h3>
            <div className="flex justify-between text-sm mb-2"><span className="text-text-secondary">Total</span><span className="font-bold text-accent text-lg">{formatCurrency(getTotal())}</span></div>
            <div className="flex justify-between text-sm mb-4"><span className="text-text-secondary">Metode</span><span className="font-medium">{paymentMethods.find(m => m.id === selectedMethod)?.name}</span></div>
            <button id="pay-now-btn" onClick={handlePay} disabled={processing}
              className="w-full py-4 bg-accent text-white font-semibold rounded-xl shadow-lg shadow-accent/30 hover:bg-accent-dark active:scale-[0.98] transition-all disabled:opacity-60">
              {processing ? 'Memproses...' : 'Bayar Sekarang'}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile fixed button */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-border p-4 z-40">
        <button id="pay-now-btn-mobile" onClick={handlePay} disabled={processing}
          className="w-full py-4 bg-accent text-white font-semibold rounded-xl shadow-lg shadow-accent/30 active:scale-[0.98] transition-all disabled:opacity-60">
          {processing ? 'Memproses...' : 'Bayar Sekarang'}
        </button>
      </div>
    </div>
  );
};

export default Pembayaran;
