import React, { useState } from 'react';
import { Shield, Eye, Check, X, ChevronDown, ChevronUp, MapPin, CreditCard } from 'lucide-react';
import { kycSubmissions as initialKyc } from '../../data/adminMockData';
import type { KYCSubmission } from '../../types/admin';

const InstructorKYC: React.FC = () => {
  const [submissions, setSubmissions] = useState<KYCSubmission[]>(initialKyc);
  const [selectedKyc, setSelectedKyc] = useState<KYCSubmission | null>(null);
  const [expandedImage, setExpandedImage] = useState<string | null>(null);

  const pendingCount = submissions.filter(s => s.status === 'pending').length;
  const verifiedCount = submissions.filter(s => s.status === 'verified').length;

  const handleVerify = (id: string) => {
    setSubmissions(prev => prev.map(s => s.id === id ? { ...s, status: 'verified' as const } : s));
    setSelectedKyc(null);
  };

  const handleReject = (id: string) => {
    setSubmissions(prev => prev.map(s => s.id === id ? { ...s, status: 'rejected' as const } : s));
    setSelectedKyc(null);
  };

  return (
    <div className="p-4 lg:p-8 page-enter">
      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6 max-w-md">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="text-2xl font-heading font-bold text-amber-700">{pendingCount}</p>
          <p className="text-xs text-amber-600 font-medium">Pending Review</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <p className="text-2xl font-heading font-bold text-green-700">{verifiedCount}</p>
          <p className="text-xs text-green-600 font-medium">Verified</p>
        </div>
      </div>

      {/* KYC List */}
      <div className="bg-white rounded-2xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-surface-input border-b border-border">
                <th className="text-left text-xs font-semibold text-text-muted px-5 py-3 uppercase tracking-wider">Instructor</th>
                <th className="text-left text-xs font-semibold text-text-muted px-5 py-3 uppercase tracking-wider hidden md:table-cell">NIK</th>
                <th className="text-left text-xs font-semibold text-text-muted px-5 py-3 uppercase tracking-wider hidden lg:table-cell">Submitted</th>
                <th className="text-center text-xs font-semibold text-text-muted px-5 py-3 uppercase tracking-wider">Status</th>
                <th className="text-center text-xs font-semibold text-text-muted px-5 py-3 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody>
              {submissions.map((kyc, i) => (
                <tr
                  key={kyc.id}
                  className="border-b border-border last:border-0 hover:bg-surface-input/50 transition-colors animate-fade-in"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img src={kyc.instructorPhoto} alt={kyc.instructorName} className="w-9 h-9 rounded-lg object-cover" />
                      <div>
                        <p className="text-sm font-semibold text-text-primary">{kyc.instructorName}</p>
                        <p className="text-xs text-text-muted">ID: {kyc.instructorId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 hidden md:table-cell">
                    <code className="text-xs bg-surface-input px-2 py-1 rounded font-mono text-text-secondary">{kyc.nik}</code>
                  </td>
                  <td className="px-5 py-4 text-sm text-text-muted hidden lg:table-cell">{kyc.submittedAt}</td>
                  <td className="px-5 py-4 text-center">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
                      kyc.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                      kyc.status === 'verified' ? 'bg-green-100 text-green-700' :
                      'bg-red-100 text-red-700'
                    }`}>{kyc.status}</span>
                  </td>
                  <td className="px-5 py-4 text-center">
                    <button
                      onClick={() => setSelectedKyc(kyc)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-primary bg-primary/5 hover:bg-primary/10 rounded-lg transition-colors"
                    >
                      <Eye size={14} /> Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ===== KYC Detail Modal ===== */}
      {selectedKyc && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => { setSelectedKyc(null); setExpandedImage(null); }}>
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center gap-4 mb-6">
                <img src={selectedKyc.instructorPhoto} alt={selectedKyc.instructorName} className="w-14 h-14 rounded-xl object-cover ring-2 ring-border" />
                <div>
                  <h3 className="text-lg font-heading font-bold text-text-primary">{selectedKyc.instructorName}</h3>
                  <p className="text-sm text-text-muted">KYC Verification Review</p>
                </div>
                <span className={`ml-auto px-3 py-1 rounded-full text-xs font-bold uppercase ${
                  selectedKyc.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                  selectedKyc.status === 'verified' ? 'bg-green-100 text-green-700' :
                  'bg-red-100 text-red-700'
                }`}>{selectedKyc.status}</span>
              </div>

              {/* Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-surface-input rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-1.5">
                    <CreditCard size={14} className="text-text-muted" />
                    <p className="text-xs text-text-muted font-medium uppercase">NIK</p>
                  </div>
                  <p className="text-sm font-semibold text-text-primary font-mono">{selectedKyc.nik}</p>
                </div>
                <div className="bg-surface-input rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-1.5">
                    <MapPin size={14} className="text-text-muted" />
                    <p className="text-xs text-text-muted font-medium uppercase">Address</p>
                  </div>
                  <p className="text-sm text-text-primary leading-snug">{selectedKyc.address}</p>
                </div>
              </div>

              {/* KTP Image */}
              <div className="mb-4">
                <button
                  onClick={() => setExpandedImage(expandedImage === 'ktp' ? null : 'ktp')}
                  className="w-full flex items-center justify-between bg-surface-input rounded-xl p-3 hover:bg-border/50 transition-colors"
                >
                  <span className="text-sm font-semibold text-text-primary flex items-center gap-2">
                    <Shield size={16} className="text-primary" />
                    KTP Photo
                  </span>
                  {expandedImage === 'ktp' ? <ChevronUp size={16} className="text-text-muted" /> : <ChevronDown size={16} className="text-text-muted" />}
                </button>
                {expandedImage === 'ktp' && (
                  <div className="mt-2 animate-fade-in">
                    <img src={selectedKyc.ktpImageUrl} alt="KTP" className="w-full rounded-xl object-cover max-h-[300px] border border-border" />
                  </div>
                )}
              </div>

              {/* Selfie+KTP Image */}
              <div className="mb-6">
                <button
                  onClick={() => setExpandedImage(expandedImage === 'selfie' ? null : 'selfie')}
                  className="w-full flex items-center justify-between bg-surface-input rounded-xl p-3 hover:bg-border/50 transition-colors"
                >
                  <span className="text-sm font-semibold text-text-primary flex items-center gap-2">
                    <Shield size={16} className="text-primary" />
                    Selfie + KTP Photo
                  </span>
                  {expandedImage === 'selfie' ? <ChevronUp size={16} className="text-text-muted" /> : <ChevronDown size={16} className="text-text-muted" />}
                </button>
                {expandedImage === 'selfie' && (
                  <div className="mt-2 animate-fade-in">
                    <img src={selectedKyc.selfieKtpUrl} alt="Selfie+KTP" className="w-full rounded-xl object-cover max-h-[300px] border border-border" />
                  </div>
                )}
              </div>

              {/* Actions */}
              {selectedKyc.status === 'pending' && (
                <div className="flex gap-3">
                  <button
                    onClick={() => { setSelectedKyc(null); setExpandedImage(null); }}
                    className="flex-1 py-2.5 text-sm font-semibold text-text-secondary bg-surface-input rounded-xl hover:bg-border transition-colors"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => handleReject(selectedKyc.id)}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-white bg-error hover:bg-error/90 rounded-xl transition-colors"
                  >
                    <X size={16} /> Reject
                  </button>
                  <button
                    onClick={() => handleVerify(selectedKyc.id)}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-white bg-success hover:bg-success/90 rounded-xl transition-colors"
                  >
                    <Check size={16} /> Verify
                  </button>
                </div>
              )}
              {selectedKyc.status !== 'pending' && (
                <button
                  onClick={() => { setSelectedKyc(null); setExpandedImage(null); }}
                  className="w-full py-2.5 text-sm font-semibold text-text-secondary bg-surface-input rounded-xl hover:bg-border transition-colors"
                >
                  Close
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InstructorKYC;
