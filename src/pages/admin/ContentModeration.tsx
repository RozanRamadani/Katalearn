import React, { useState } from 'react';
import { Eye, Check, X, Search, FileText, BookOpen, AlertTriangle } from 'lucide-react';
import { pendingContents as initialContents } from '../../data/adminMockData';
import type { PendingContent } from '../../types/admin';

type TabKey = 'pending-article' | 'pending-course' | 'approved' | 'rejected';

const ContentModeration: React.FC = () => {
  const [contents, setContents] = useState<PendingContent[]>(initialContents);
  const [activeTab, setActiveTab] = useState<TabKey>('pending-article');
  const [search, setSearch] = useState('');
  const [previewItem, setPreviewItem] = useState<PendingContent | null>(null);
  const [confirmApprove, setConfirmApprove] = useState<PendingContent | null>(null);
  const [rejectItem, setRejectItem] = useState<PendingContent | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  const tabs: { key: TabKey; label: string; count: number }[] = [
    { key: 'pending-article', label: 'Artikel Pending', count: contents.filter(c => c.status === 'pending' && c.type === 'article').length },
    { key: 'pending-course', label: 'Produk Pending', count: contents.filter(c => c.status === 'pending' && c.type === 'course').length },
    { key: 'approved', label: 'Sudah Diverifikasi', count: contents.filter(c => c.status === 'approved').length },
    { key: 'rejected', label: 'Ditolak', count: contents.filter(c => c.status === 'rejected').length },
  ];

  const filteredContents = contents.filter(c => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.author.toLowerCase().includes(search.toLowerCase());
    if (activeTab === 'pending-article') return c.status === 'pending' && c.type === 'article' && matchSearch;
    if (activeTab === 'pending-course') return c.status === 'pending' && c.type === 'course' && matchSearch;
    if (activeTab === 'approved') return c.status === 'approved' && matchSearch;
    if (activeTab === 'rejected') return c.status === 'rejected' && matchSearch;
    return false;
  });

  const handleApprove = (item: PendingContent) => {
    setContents(prev => prev.map(c => c.id === item.id ? { ...c, status: 'approved' as const } : c));
    setConfirmApprove(null);
  };

  const handleReject = () => {
    if (!rejectItem || !rejectReason.trim()) return;
    setContents(prev => prev.map(c => c.id === rejectItem.id ? { ...c, status: 'rejected' as const, rejectionReason: rejectReason } : c));
    setRejectItem(null);
    setRejectReason('');
  };

  return (
    <div className="p-4 lg:p-8 page-enter">
      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search content or author..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-surface-input rounded-xl p-1 mb-6 overflow-x-auto scrollbar-hide">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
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

      {/* Content Grid */}
      {filteredContents.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-border">
          <FileText size={48} className="mx-auto text-text-muted mb-3" />
          <p className="text-text-secondary font-medium">No content found in this category</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredContents.map((item, i) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-border overflow-hidden card-hover animate-fade-in"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="relative">
                <img src={item.thumbnail} alt={item.title} className="w-full h-40 object-cover" />
                <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wider ${
                  item.type === 'article' ? 'bg-blue-500 text-white' : 'bg-purple-500 text-white'
                }`}>
                  {item.type === 'article' ? <FileText size={12} className="inline mr-1" /> : <BookOpen size={12} className="inline mr-1" />}
                  {item.type}
                </span>
                <span className={`absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                  item.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                  item.status === 'approved' ? 'bg-green-100 text-green-700' :
                  'bg-red-100 text-red-700'
                }`}>{item.status}</span>
              </div>

              <div className="p-4">
                <h3 className="font-heading font-bold text-text-primary text-sm mb-1 line-clamp-1">{item.title}</h3>
                <div className="flex items-center gap-2 mb-3">
                  <img src={item.authorPhoto} alt={item.author} className="w-5 h-5 rounded-full object-cover" />
                  <span className="text-xs text-text-muted">{item.author}</span>
                  <span className="text-xs text-text-muted">• {item.submittedAt}</span>
                </div>
                <p className="text-xs text-text-secondary line-clamp-2 mb-4">{item.description}</p>

                {item.status === 'rejected' && item.rejectionReason && (
                  <div className="bg-red-50 border border-red-100 rounded-lg p-2.5 mb-3">
                    <p className="text-xs text-red-600 flex gap-1.5">
                      <AlertTriangle size={14} className="shrink-0 mt-0.5" />
                      <span>{item.rejectionReason}</span>
                    </p>
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    onClick={() => setPreviewItem(item)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-primary bg-primary/5 hover:bg-primary/10 rounded-lg transition-colors"
                  >
                    <Eye size={14} /> Preview
                  </button>
                  {item.status === 'pending' && (
                    <>
                      <button
                        onClick={() => setConfirmApprove(item)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-white bg-success hover:bg-success/90 rounded-lg transition-colors"
                      >
                        <Check size={14} /> Approve
                      </button>
                      <button
                        onClick={() => setRejectItem(item)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-white bg-error hover:bg-error/90 rounded-lg transition-colors"
                      >
                        <X size={14} /> Reject
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ===== Preview Modal ===== */}
      {previewItem && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setPreviewItem(null)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <img src={previewItem.thumbnail} alt={previewItem.title} className="w-full h-56 object-cover rounded-t-2xl" />
            <div className="p-6">
              <span className={`px-2.5 py-1 rounded-lg text-xs font-bold uppercase ${
                previewItem.type === 'article' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
              }`}>{previewItem.type}</span>
              <h2 className="text-xl font-heading font-bold text-text-primary mt-3 mb-2">{previewItem.title}</h2>
              <div className="flex items-center gap-3 mb-4">
                <img src={previewItem.authorPhoto} alt={previewItem.author} className="w-8 h-8 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-semibold text-text-primary">{previewItem.author}</p>
                  <p className="text-xs text-text-muted">{previewItem.category} • {previewItem.submittedAt}</p>
                </div>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">{previewItem.description}</p>
              <div className="flex justify-end mt-6">
                <button onClick={() => setPreviewItem(null)} className="px-4 py-2 bg-surface-input text-text-secondary text-sm font-semibold rounded-xl hover:bg-border transition-colors">
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===== Approve Confirmation Modal ===== */}
      {confirmApprove && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setConfirmApprove(null)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6 animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Check size={28} className="text-success" />
            </div>
            <h3 className="text-lg font-heading font-bold text-text-primary text-center mb-2">Approve Content?</h3>
            <p className="text-sm text-text-secondary text-center mb-6">
              Are you sure you want to approve <strong>"{confirmApprove.title}"</strong> by {confirmApprove.author}? This will publish the content live.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmApprove(null)} className="flex-1 py-2.5 text-sm font-semibold text-text-secondary bg-surface-input rounded-xl hover:bg-border transition-colors">
                Cancel
              </button>
              <button onClick={() => handleApprove(confirmApprove)} className="flex-1 py-2.5 text-sm font-semibold text-white bg-success hover:bg-success/90 rounded-xl transition-colors">
                Yes, Approve
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== Reject Modal (Mandatory Reason) ===== */}
      {rejectItem && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => { setRejectItem(null); setRejectReason(''); }}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6 animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <X size={28} className="text-error" />
            </div>
            <h3 className="text-lg font-heading font-bold text-text-primary text-center mb-2">Reject Content</h3>
            <p className="text-sm text-text-secondary text-center mb-4">
              Rejecting <strong>"{rejectItem.title}"</strong> by {rejectItem.author}.
            </p>
            <div className="mb-4">
              <label className="text-sm font-semibold text-text-primary mb-1.5 block">
                Rejection Reason <span className="text-error">*</span>
              </label>
              <textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                rows={4}
                placeholder="Provide a clear reason for rejection..."
                className="w-full px-4 py-3 bg-surface-input border border-border rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-error/20 focus:border-error transition-all"
              />
              {rejectReason.trim().length === 0 && (
                <p className="text-xs text-error mt-1">A rejection reason is required.</p>
              )}
            </div>
            <div className="flex gap-3">
              <button onClick={() => { setRejectItem(null); setRejectReason(''); }} className="flex-1 py-2.5 text-sm font-semibold text-text-secondary bg-surface-input rounded-xl hover:bg-border transition-colors">
                Cancel
              </button>
              <button
                onClick={handleReject}
                disabled={!rejectReason.trim()}
                className="flex-1 py-2.5 text-sm font-semibold text-white bg-error hover:bg-error/90 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Reject Content
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContentModeration;
