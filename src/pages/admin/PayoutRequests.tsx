import React, { useState } from 'react';
import { Check, X, AlertTriangle } from 'lucide-react';
import { payoutRequests as initialPayouts } from '../../data/adminMockData';
import type { PayoutRequest } from '../../types/admin';

const formatCurrency = (val: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val);

const PayoutRequests: React.FC = () => {
  const [payouts, setPayouts] = useState<PayoutRequest[]>(initialPayouts);
  const [rejectItem, setRejectItem] = useState<PayoutRequest | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [confirmPay, setConfirmPay] = useState<PayoutRequest | null>(null);
  const [activeTab, setActiveTab] = useState<'pending' | 'paid' | 'rejected'>('pending');

  const filtered = payouts.filter(p => p.status === activeTab);

  const handlePay = () => {
    if (!confirmPay) return;
    setPayouts(prev => prev.map(p => p.id === confirmPay.id ? { ...p, status: 'paid' as const } : p));
    setConfirmPay(null);
  };

  const handleReject = () => {
    if (!rejectItem || !rejectReason.trim()) return;
    setPayouts(prev => prev.map(p => p.id === rejectItem.id ? { ...p, status: 'rejected' as const, rejectionReason: rejectReason } : p));
    setRejectItem(null);
    setRejectReason('');
  };

  const tabs = [
    { key: 'pending' as const, label: 'Pending', count: payouts.filter(p => p.status === 'pending').length },
    { key: 'paid' as const, label: 'Paid', count: payouts.filter(p => p.status === 'paid').length },
    { key: 'rejected' as const, label: 'Rejected', count: payouts.filter(p => p.status === 'rejected').length },
  ];

  const totalPending = payouts.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="p-4 lg:p-8 page-enter">
      {/* Summary */}
      <div className="bg-gradient-to-r from-primary to-primary-light rounded-2xl p-6 text-white mb-6">
        <p className="text-sm text-white/70 font-medium mb-1">Total Pending Payouts</p>
        <p className="text-3xl font-heading font-bold">{formatCurrency(totalPending)}</p>
        <p className="text-sm text-white/60 mt-1">{payouts.filter(p => p.status === 'pending').length} payout requests waiting</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-surface-input rounded-xl p-1 mb-6 overflow-x-auto scrollbar-hide">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${
              activeTab === tab.key ? 'bg-white text-primary shadow-sm' : 'text-text-muted hover:text-text-primary'
            }`}
          >
            {tab.label}
            <span className={`text-xs px-1.5 py-0.5 rounded-full ${
              activeTab === tab.key ? 'bg-primary/10 text-primary' : 'bg-gray-200 text-text-muted'
            }`}>{tab.count}</span>
          </button>
        ))}
      </div>

      {/* Payout List */}
      <div className="space-y-3">
        {filtered.length === 0 && (
          <div className="bg-white rounded-2xl p-12 text-center border border-border">
            <Check size={48} className="mx-auto text-text-muted mb-3" />
            <p className="text-text-secondary font-medium">No payout requests in this category</p>
          </div>
        )}
        {filtered.map((payout, i) => (
          <div
            key={payout.id}
            className="bg-white rounded-2xl border border-border p-5 card-hover animate-fade-in"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {/* Instructor */}
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <img src={payout.instructorPhoto} alt={payout.instructorName} className="w-11 h-11 rounded-xl object-cover" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-text-primary truncate">{payout.instructorName}</p>
                  <p className="text-xs text-text-muted">{payout.bankName} — {payout.accountNumber}</p>
                </div>
              </div>

              {/* Amount */}
              <div className="text-right sm:text-center px-4">
                <p className="text-lg font-heading font-bold text-accent">{formatCurrency(payout.amount)}</p>
                <p className="text-xs text-text-muted">{payout.requestedAt}</p>
              </div>

              {/* Actions */}
              <div className="flex gap-2 shrink-0">
                {payout.status === 'pending' && (
                  <>
                    <button
                      onClick={() => setRejectItem(payout)}
                      className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-error bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                    >
                      <X size={14} /> Reject
                    </button>
                    <button
                      onClick={() => setConfirmPay(payout)}
                      className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-success hover:bg-success/90 rounded-lg transition-colors"
                    >
                      <Check size={14} /> Mark as Paid
                    </button>
                  </>
                )}
                {payout.status === 'paid' && (
                  <span className="px-3 py-2 text-xs font-bold text-green-700 bg-green-100 rounded-lg">✓ Paid</span>
                )}
                {payout.status === 'rejected' && (
                  <div>
                    <span className="px-3 py-2 text-xs font-bold text-red-700 bg-red-100 rounded-lg block mb-1">Rejected</span>
                    {payout.rejectionReason && (
                      <p className="text-xs text-red-500 max-w-[200px]">{payout.rejectionReason}</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ===== Confirm Pay Modal ===== */}
      {confirmPay && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setConfirmPay(null)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6 animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Check size={28} className="text-success" />
            </div>
            <h3 className="text-lg font-heading font-bold text-text-primary text-center mb-2">Mark as Paid</h3>
            <p className="text-sm text-text-secondary text-center mb-4">
              Confirming payout of <strong>{formatCurrency(confirmPay.amount)}</strong> to <strong>{confirmPay.instructorName}</strong>
            </p>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-5">
              <div className="flex gap-2">
                <AlertTriangle size={16} className="text-amber-600 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-700 font-medium">
                  Ensure you have manually transferred the funds before confirming. This action marks the payout as completed.
                </p>
              </div>
            </div>
            <div className="bg-surface-input rounded-xl p-3 mb-5 space-y-1.5">
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Bank:</span>
                <span className="font-medium text-text-primary">{confirmPay.bankName}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Account:</span>
                <span className="font-mono text-text-primary">{confirmPay.accountNumber}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Amount:</span>
                <span className="font-bold text-accent">{formatCurrency(confirmPay.amount)}</span>
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setConfirmPay(null)} className="flex-1 py-2.5 text-sm font-semibold text-text-secondary bg-surface-input rounded-xl hover:bg-border transition-colors">Cancel</button>
              <button onClick={handlePay} className="flex-1 py-2.5 text-sm font-semibold text-white bg-success hover:bg-success/90 rounded-xl transition-colors">Confirm Paid</button>
            </div>
          </div>
        </div>
      )}

      {/* ===== Reject Payout Modal ===== */}
      {rejectItem && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => { setRejectItem(null); setRejectReason(''); }}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6 animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <X size={28} className="text-error" />
            </div>
            <h3 className="text-lg font-heading font-bold text-text-primary text-center mb-2">Reject Payout</h3>
            <p className="text-sm text-text-secondary text-center mb-4">
              Rejecting payout of {formatCurrency(rejectItem.amount)} for {rejectItem.instructorName}.
            </p>
            <div className="mb-4">
              <label className="text-sm font-semibold text-text-primary mb-1.5 block">
                Rejection Reason <span className="text-error">*</span>
              </label>
              <textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                rows={3}
                placeholder="Provide a reason..."
                className="w-full px-4 py-3 bg-surface-input border border-border rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-error/20 focus:border-error transition-all"
              />
            </div>
            <div className="flex gap-3">
              <button onClick={() => { setRejectItem(null); setRejectReason(''); }} className="flex-1 py-2.5 text-sm font-semibold text-text-secondary bg-surface-input rounded-xl hover:bg-border transition-colors">Cancel</button>
              <button
                onClick={handleReject}
                disabled={!rejectReason.trim()}
                className="flex-1 py-2.5 text-sm font-semibold text-white bg-error hover:bg-error/90 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Reject Payout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PayoutRequests;
