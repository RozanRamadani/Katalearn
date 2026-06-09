import React, { useState } from 'react';
import { Search, Download, RotateCcw, Loader2 } from 'lucide-react';
import { adminTransactions as initialTransactions } from '../../data/adminMockData';
import type { AdminTransaction } from '../../types/admin';

const formatCurrency = (val: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val);

const TransactionLog: React.FC = () => {
  const [transactions, setTransactions] = useState<AdminTransaction[]>(initialTransactions);
  const [search, setSearch] = useState('');
  const [exporting, setExporting] = useState(false);
  const [refundItem, setRefundItem] = useState<AdminTransaction | null>(null);
  const [refundAmount, setRefundAmount] = useState('');

  const filtered = transactions.filter(t =>
    t.id.toLowerCase().includes(search.toLowerCase()) ||
    t.studentName.toLowerCase().includes(search.toLowerCase()) ||
    t.itemTitle.toLowerCase().includes(search.toLowerCase()) ||
    t.instructorName.toLowerCase().includes(search.toLowerCase())
  );

  const handleExport = () => {
    setExporting(true);
    setTimeout(() => {
      const csv = [
        'ID,Date,Student,Item,Instructor,Amount,Status',
        ...transactions.map(t => `${t.id},${t.date},${t.studentName},${t.itemTitle},${t.instructorName},${t.amount},${t.status}`),
      ].join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'transactions.csv';
      a.click();
      URL.revokeObjectURL(url);
      setExporting(false);
    }, 1500);
  };

  const handleRefund = () => {
    if (!refundItem) return;
    const amount = parseInt(refundAmount.replace(/\D/g, '')) || refundItem.amount;
    if (amount <= 0 || amount > refundItem.amount) return;
    setTransactions(prev => prev.map(t => t.id === refundItem.id ? { ...t, status: 'refunded' as const } : t));
    setRefundItem(null);
    setRefundAmount('');
  };

  return (
    <div className="p-4 lg:p-8 page-enter">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row justify-between gap-3 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search by ID, student, item, instructor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
        </div>
        <button
          onClick={handleExport}
          disabled={exporting}
          className="flex items-center gap-2 px-4 py-2.5 bg-accent hover:bg-accent-dark text-white text-sm font-semibold rounded-xl transition-colors disabled:opacity-70 shadow-lg shadow-accent/20"
        >
          {exporting ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
          {exporting ? 'Exporting...' : 'Export CSV'}
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6 max-w-xl">
        <div className="bg-green-50 border border-green-200 rounded-xl p-3">
          <p className="text-lg font-heading font-bold text-green-700">{transactions.filter(t => t.status === 'success').length}</p>
          <p className="text-xs text-green-600 font-medium">Success</p>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
          <p className="text-lg font-heading font-bold text-amber-700">{transactions.filter(t => t.status === 'pending').length}</p>
          <p className="text-xs text-amber-600 font-medium">Pending</p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-3">
          <p className="text-lg font-heading font-bold text-red-700">{transactions.filter(t => t.status === 'refunded').length}</p>
          <p className="text-xs text-red-600 font-medium">Refunded</p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-surface-input border-b border-border">
                <th className="text-left text-xs font-semibold text-text-muted px-5 py-3 uppercase tracking-wider">ID</th>
                <th className="text-left text-xs font-semibold text-text-muted px-5 py-3 uppercase tracking-wider">Date</th>
                <th className="text-left text-xs font-semibold text-text-muted px-5 py-3 uppercase tracking-wider">Student</th>
                <th className="text-left text-xs font-semibold text-text-muted px-5 py-3 uppercase tracking-wider hidden lg:table-cell">Item</th>
                <th className="text-left text-xs font-semibold text-text-muted px-5 py-3 uppercase tracking-wider hidden xl:table-cell">Instructor</th>
                <th className="text-right text-xs font-semibold text-text-muted px-5 py-3 uppercase tracking-wider">Amount</th>
                <th className="text-center text-xs font-semibold text-text-muted px-5 py-3 uppercase tracking-wider">Status</th>
                <th className="text-center text-xs font-semibold text-text-muted px-5 py-3 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((tx, i) => (
                <tr
                  key={tx.id}
                  className="border-b border-border last:border-0 hover:bg-surface-input/50 transition-colors animate-fade-in"
                  style={{ animationDelay: `${i * 40}ms` }}
                >
                  <td className="px-5 py-3.5">
                    <code className="text-xs bg-surface-input px-2 py-0.5 rounded font-mono text-text-secondary">{tx.id}</code>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-text-muted">{tx.date}</td>
                  <td className="px-5 py-3.5 text-sm font-medium text-text-primary">{tx.studentName}</td>
                  <td className="px-5 py-3.5 text-sm text-text-secondary hidden lg:table-cell">{tx.itemTitle}</td>
                  <td className="px-5 py-3.5 text-sm text-text-muted hidden xl:table-cell">{tx.instructorName}</td>
                  <td className="px-5 py-3.5 text-sm font-semibold text-text-primary text-right">{formatCurrency(tx.amount)}</td>
                  <td className="px-5 py-3.5 text-center">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold capitalize ${
                      tx.status === 'success' ? 'bg-green-100 text-green-700' :
                      tx.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                      'bg-red-100 text-red-700'
                    }`}>{tx.status}</span>
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    {tx.status === 'success' && (
                      <button
                        onClick={() => { setRefundItem(tx); setRefundAmount(tx.amount.toString()); }}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-error bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                      >
                        <RotateCcw size={12} /> Refund
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="p-12 text-center">
            <Search size={40} className="mx-auto text-text-muted mb-3" />
            <p className="text-text-secondary font-medium">No transactions found</p>
          </div>
        )}
      </div>

      {/* ===== Refund Modal ===== */}
      {refundItem && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => { setRefundItem(null); setRefundAmount(''); }}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6 animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <RotateCcw size={28} className="text-error" />
            </div>
            <h3 className="text-lg font-heading font-bold text-text-primary text-center mb-2">Process Refund</h3>
            <p className="text-sm text-text-secondary text-center mb-4">
              Transaction <strong>{refundItem.id}</strong> — {refundItem.itemTitle}
            </p>

            <div className="bg-surface-input rounded-xl p-3 mb-4 space-y-1.5">
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Student:</span>
                <span className="font-medium text-text-primary">{refundItem.studentName}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Original Amount:</span>
                <span className="font-semibold text-text-primary">{formatCurrency(refundItem.amount)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Payment:</span>
                <span className="text-text-secondary">{refundItem.paymentMethod}</span>
              </div>
            </div>

            <div className="mb-4">
              <label className="text-sm font-semibold text-text-primary mb-1.5 block">Refund Amount</label>
              <input
                type="text"
                value={refundAmount}
                onChange={(e) => setRefundAmount(e.target.value.replace(/[^0-9]/g, ''))}
                className="w-full px-4 py-2.5 bg-surface-input border border-border rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-error/20 focus:border-error transition-all"
              />
              {parseInt(refundAmount) > refundItem.amount && (
                <p className="text-xs text-error mt-1">Amount cannot exceed original transaction.</p>
              )}
            </div>

            <div className="flex gap-3">
              <button onClick={() => { setRefundItem(null); setRefundAmount(''); }} className="flex-1 py-2.5 text-sm font-semibold text-text-secondary bg-surface-input rounded-xl hover:bg-border transition-colors">Cancel</button>
              <button
                onClick={handleRefund}
                disabled={!refundAmount || parseInt(refundAmount) <= 0 || parseInt(refundAmount) > refundItem.amount}
                className="flex-1 py-2.5 text-sm font-semibold text-white bg-error hover:bg-error/90 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Process Refund
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransactionLog;
