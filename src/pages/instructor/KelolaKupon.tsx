import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, ToggleLeft, ToggleRight, Ticket, Search, MoreVertical, Copy, Trash2, CheckCircle2, Percent, DollarSign, RefreshCw, Calendar, Users } from 'lucide-react';
import { coupons as mockCoupons, courses } from '../../data/mockData';
import type { Coupon } from '../../types';

const KelolaKupon: React.FC = () => {
  const navigate = useNavigate();
  const [couponsList, setCouponsList] = useState<Coupon[]>(mockCoupons);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [newCoupon, setNewCoupon] = useState<Partial<Coupon>>({
    code: '',
    type: 'percentage',
    discount: 0,
    usageLimit: 100,
    expiresAt: '',
    active: true,
  });
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const [selectAllCourses, setSelectAllCourses] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleCouponStatus = (id: string) => {
    setCouponsList(prev => prev.map(c => c.id === id ? { ...c, active: !c.active } : c));
  };

  const deleteCoupon = (id: string) => {
    setCouponsList(prev => prev.filter(c => c.id !== id));
  };

  const generateCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 8; i++) code += chars.charAt(Math.floor(Math.random() * chars.length));
    setNewCoupon(prev => ({ ...prev, code: `PROMO-${code}` }));
  };

  const handleSaveCoupon = () => {
    setIsSubmitting(true);
    setTimeout(() => {
       const created: Coupon = {
          id: `cpn_${Date.now()}`,
          code: newCoupon.code || 'NEW-PROMO',
          type: newCoupon.type as 'percentage' | 'fixed',
          discount: Number(newCoupon.discount),
          usageLimit: Number(newCoupon.usageLimit),
          usageCount: 0,
          expiresAt: newCoupon.expiresAt || '31 Dec 2026',
          active: true,
          courseId: selectAllCourses ? undefined : selectedCourses[0] // Simplify for mock
       };
       setCouponsList([created, ...couponsList]);
       setShowModal(false);
       setIsSubmitting(false);
       setNewCoupon({ code: '', type: 'percentage', discount: 0, usageLimit: 100, expiresAt: '', active: true });
    }, 1000);
  };

  const filteredCoupons = couponsList.filter(c => c.code.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="min-h-screen bg-surface pb-20 lg:pb-8 page-enter relative">
      <div className="flex items-center justify-between px-4 md:px-8 py-3 bg-white border-b border-border/30 max-w-6xl mx-auto">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-text-secondary hover:bg-surface-input rounded-full transition-colors"><ArrowLeft size={20} /></button>
        <h1 className="font-heading font-bold text-lg">Promotional Engine</h1>
        <div className="w-8" />
      </div>

      <div className="max-w-6xl mx-auto px-5 md:px-8 pt-6">
         {/* Top Actions */}
         <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="relative flex-1 max-w-md">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
               <input 
                  type="text" 
                  placeholder="Cari kode kupon..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-border rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-sm"
               />
            </div>
            <button 
               onClick={() => setShowModal(true)}
               className="flex items-center justify-center gap-2 px-6 py-2.5 bg-primary text-white font-bold rounded-xl hover:bg-primary-dark transition-colors shadow-md shadow-primary/20 shrink-0"
            >
               <Plus size={18} /> Buat Kupon Baru
            </button>
         </div>

         {/* Registry Ledger */}
         <div className="bg-white rounded-2xl shadow-sm border border-border/50 overflow-hidden">
            <div className="overflow-x-auto">
               <table className="w-full text-left border-collapse min-w-[800px]">
                  <thead>
                     <tr className="bg-surface-input text-xs font-bold text-text-secondary uppercase tracking-wider">
                        <th className="px-6 py-4">Kode Kupon</th>
                        <th className="px-6 py-4">Diskon</th>
                        <th className="px-6 py-4">Penggunaan</th>
                        <th className="px-6 py-4">Masa Berlaku</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4 text-right">Aksi</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                     {filteredCoupons.map((coupon) => {
                        const usagePercent = Math.min((coupon.usageCount / coupon.usageLimit) * 100, 100);
                        const isExpired = false; // Mock logic
                        
                        return (
                           <tr key={coupon.id} className="hover:bg-surface/50 transition-colors">
                              <td className="px-6 py-4">
                                 <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                                       <Ticket className="text-accent" size={20} />
                                    </div>
                                    <div>
                                       <p className="font-mono font-bold text-base text-text-primary">{coupon.code}</p>
                                       <p className="text-xs text-text-muted mt-0.5">{coupon.courseId ? 'Kursus Spesifik' : 'Semua Kursus'}</p>
                                    </div>
                                 </div>
                              </td>
                              <td className="px-6 py-4">
                                 <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-input rounded-md font-bold text-sm">
                                    {coupon.type === 'percentage' ? (
                                       <><Percent size={14} className="text-primary" /> {coupon.discount}%</>
                                    ) : (
                                       <><DollarSign size={14} className="text-success" /> Rp {coupon.discount.toLocaleString()}</>
                                    )}
                                 </div>
                              </td>
                              <td className="px-6 py-4">
                                 <div className="w-48">
                                    <div className="flex justify-between text-xs font-medium mb-1.5">
                                       <span className="text-text-secondary">{coupon.usageCount} digunakan</span>
                                       <span className="text-text-muted">Max {coupon.usageLimit}</span>
                                    </div>
                                    <div className="w-full h-2 bg-surface-input rounded-full overflow-hidden">
                                       <div className={`h-full rounded-full ${usagePercent > 90 ? 'bg-error' : usagePercent > 50 ? 'bg-accent' : 'bg-success'}`} style={{ width: `${usagePercent}%` }} />
                                    </div>
                                 </div>
                              </td>
                              <td className="px-6 py-4">
                                 <div className="flex items-center gap-2 text-sm text-text-secondary">
                                    <Calendar size={16} className="text-text-muted" />
                                    <span className={isExpired ? 'text-error font-medium' : ''}>{coupon.expiresAt}</span>
                                 </div>
                              </td>
                              <td className="px-6 py-4">
                                 <button onClick={() => toggleCouponStatus(coupon.id)} className="flex items-center gap-2">
                                    {coupon.active ? (
                                       <><ToggleRight size={32} className="text-success" /> <span className="text-xs font-bold text-success">Aktif</span></>
                                    ) : (
                                       <><ToggleLeft size={32} className="text-text-muted" /> <span className="text-xs font-bold text-text-muted">Nonaktif</span></>
                                    )}
                                 </button>
                              </td>
                              <td className="px-6 py-4 text-right">
                                 <div className="flex items-center justify-end gap-2">
                                    <button className="p-2 text-text-muted hover:text-primary hover:bg-primary/10 rounded-lg transition-colors" title="Salin Kode">
                                       <Copy size={18} />
                                    </button>
                                    <button onClick={() => deleteCoupon(coupon.id)} className="p-2 text-text-muted hover:text-error hover:bg-error/10 rounded-lg transition-colors" title="Hapus">
                                       <Trash2 size={18} />
                                    </button>
                                 </div>
                              </td>
                           </tr>
                        );
                     })}
                     {filteredCoupons.length === 0 && (
                        <tr>
                           <td colSpan={6} className="px-6 py-12 text-center text-text-muted">
                              Tidak ada kupon yang ditemukan.
                           </td>
                        </tr>
                     )}
                  </tbody>
               </table>
            </div>
         </div>
      </div>

      {/* Generator Modal */}
      {showModal && (
         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity" onClick={() => setShowModal(false)} />
            <div className="bg-white rounded-3xl w-full max-w-2xl z-10 overflow-hidden shadow-2xl flex flex-col max-h-[90vh] animate-fade-in">
               <div className="bg-surface-input px-6 py-4 border-b border-border flex items-center justify-between shrink-0">
                  <h2 className="font-heading font-bold text-lg flex items-center gap-2"><Ticket className="text-primary" /> Buat Kupon Baru</h2>
                  <button onClick={() => setShowModal(false)} className="text-text-secondary hover:text-text-primary">Tutup</button>
               </div>
               
               <div className="p-6 overflow-y-auto flex-1 custom-scrollbar space-y-6">
                  {/* Coupon Code */}
                  <div>
                     <label className="block text-sm font-bold text-text-primary mb-2">Kode Voucher</label>
                     <div className="flex gap-3">
                        <input 
                           type="text" 
                           value={newCoupon.code}
                           onChange={(e) => setNewCoupon({...newCoupon, code: e.target.value.toUpperCase()})}
                           className="flex-1 border border-border rounded-xl p-3.5 bg-surface focus:outline-none focus:border-primary font-mono font-bold text-lg uppercase" 
                           placeholder="CTH: DISKON50"
                        />
                        <button onClick={generateCode} className="px-4 bg-surface-input border border-border rounded-xl font-bold text-sm hover:bg-border transition-colors flex items-center gap-2 text-text-secondary">
                           <RefreshCw size={16} /> Generate
                        </button>
                     </div>
                  </div>

                  {/* Discount Configuration */}
                  <div className="grid grid-cols-2 gap-6 bg-surface p-5 rounded-2xl border border-border/50">
                     <div>
                        <label className="block text-sm font-bold text-text-primary mb-2">Tipe Diskon</label>
                        <div className="flex bg-surface-input p-1 rounded-xl">
                           <button onClick={() => setNewCoupon({...newCoupon, type: 'percentage'})} className={`flex-1 py-2 text-sm font-bold rounded-lg flex items-center justify-center gap-2 transition-all ${newCoupon.type === 'percentage' ? 'bg-white shadow-sm text-primary' : 'text-text-secondary'}`}>
                              <Percent size={16} /> Persen (%)
                           </button>
                           <button onClick={() => setNewCoupon({...newCoupon, type: 'fixed'})} className={`flex-1 py-2 text-sm font-bold rounded-lg flex items-center justify-center gap-2 transition-all ${newCoupon.type === 'fixed' ? 'bg-white shadow-sm text-success' : 'text-text-secondary'}`}>
                              <DollarSign size={16} /> Nominal (Rp)
                           </button>
                        </div>
                     </div>
                     <div>
                        <label className="block text-sm font-bold text-text-primary mb-2">Nilai Diskon</label>
                        <div className="relative">
                           <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-text-muted">
                              {newCoupon.type === 'fixed' ? 'Rp' : ''}
                           </span>
                           <input 
                              type="number" 
                              value={newCoupon.discount || ''}
                              onChange={(e) => setNewCoupon({...newCoupon, discount: Number(e.target.value)})}
                              className={`w-full border border-border rounded-xl p-3.5 bg-white focus:outline-none focus:border-primary font-bold ${newCoupon.type === 'fixed' ? 'pl-10' : 'pl-4 pr-10'}`} 
                              placeholder="0"
                           />
                           {newCoupon.type === 'percentage' && (
                              <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-text-muted">%</span>
                           )}
                        </div>
                     </div>
                  </div>

                  {/* Limits */}
                  <div className="grid grid-cols-2 gap-6">
                     <div>
                        <label className="block text-sm font-bold text-text-primary mb-2">Batas Kuota Penggunaan</label>
                        <div className="relative">
                           <Users size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                           <input 
                              type="number" 
                              value={newCoupon.usageLimit}
                              onChange={(e) => setNewCoupon({...newCoupon, usageLimit: Number(e.target.value)})}
                              className="w-full border border-border rounded-xl p-3.5 pl-11 bg-surface focus:outline-none focus:border-primary" 
                           />
                        </div>
                     </div>
                     <div>
                        <label className="block text-sm font-bold text-text-primary mb-2">Berlaku Hingga</label>
                        <div className="relative">
                           <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                           <input 
                              type="date" 
                              className="w-full border border-border rounded-xl p-3.5 pl-11 bg-surface focus:outline-none focus:border-primary" 
                              onChange={(e) => setNewCoupon({...newCoupon, expiresAt: e.target.value})}
                           />
                        </div>
                     </div>
                  </div>

                  {/* Course Assignment Registry */}
                  <div>
                     <label className="block text-sm font-bold text-text-primary mb-3">Terapkan Kupon Pada</label>
                     <div className="border border-border rounded-xl overflow-hidden">
                        <label className="flex items-center gap-3 p-4 bg-surface-input border-b border-border cursor-pointer">
                           <input 
                              type="checkbox" 
                              checked={selectAllCourses} 
                              onChange={(e) => setSelectAllCourses(e.target.checked)}
                              className="w-5 h-5 rounded border-border text-primary focus:ring-primary"
                           />
                           <span className="font-bold text-sm">Semua Kursus Aktif Saya</span>
                        </label>
                        
                        {!selectAllCourses && (
                           <div className="max-h-48 overflow-y-auto p-2 bg-white">
                              {courses.map(course => (
                                 <label key={course.id} className="flex items-center gap-3 p-3 hover:bg-surface rounded-lg cursor-pointer transition-colors">
                                    <input 
                                       type="checkbox" 
                                       checked={selectedCourses.includes(course.id)}
                                       onChange={(e) => {
                                          if (e.target.checked) setSelectedCourses([...selectedCourses, course.id]);
                                          else setSelectedCourses(selectedCourses.filter(id => id !== course.id));
                                       }}
                                       className="w-4 h-4 rounded border-border text-primary focus:ring-primary"
                                    />
                                    <div className="flex items-center gap-3">
                                       <img src={course.thumbnail} alt="" className="w-10 h-10 rounded object-cover" />
                                       <div>
                                          <p className="text-sm font-semibold line-clamp-1">{course.title}</p>
                                          <p className="text-xs text-text-muted">Rp {course.price.toLocaleString()}</p>
                                       </div>
                                    </div>
                                 </label>
                              ))}
                           </div>
                        )}
                     </div>
                  </div>
               </div>

               <div className="p-6 bg-white border-t border-border shrink-0 flex gap-4">
                  <button onClick={() => setShowModal(false)} className="px-6 py-3.5 bg-surface-input text-text-primary font-bold rounded-xl hover:bg-border transition-colors">Batal</button>
                  <button 
                     onClick={handleSaveCoupon}
                     disabled={isSubmitting || !newCoupon.code || !newCoupon.discount}
                     className="flex-1 py-3.5 bg-accent text-white font-bold rounded-xl hover:bg-accent-dark transition-all disabled:opacity-50 flex items-center justify-center shadow-lg shadow-accent/20"
                  >
                     {isSubmitting ? 'Memproses...' : 'Aktifkan Kupon Sekarang'}
                  </button>
               </div>
            </div>
         </div>
      )}
    </div>
  );
};

export default KelolaKupon;
