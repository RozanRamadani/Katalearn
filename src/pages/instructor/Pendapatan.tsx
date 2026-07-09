import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, TrendingUp, DollarSign, ShoppingCart, Users, AlertCircle, CheckCircle2, UploadCloud, FileText, ChevronRight, History, Clock } from 'lucide-react';
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { revenueData, topCourses, payoutHistory, currentInstructor } from '../../data/mockData';
import { formatCurrency } from '../../utils/format';

const Pendapatan: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Overview');
  const [period, setPeriod] = useState('30 Hari');
  const periods = ['7 Hari', '30 Hari', '90 Hari', 'Semua'];

  // Mocking auth user
  const user = currentInstructor; 
  const [kycStatus, setKycStatus] = useState(user.kycStatus || 'not_started');
  
  // Modal states
  const [showKycModal, setShowKycModal] = useState(false);
  const [kycStep, setKycStep] = useState(1);
  const [showPayoutModal, setShowPayoutModal] = useState(false);
  const [payoutAmount, setPayoutAmount] = useState('');

  const availableBalance = 4200000;
  const pendingBalance = 1500000; // Escrow
  const minPayout = 500000;

  const handleTarikDana = () => {
    if (kycStatus !== 'verified') {
      setShowKycModal(true);
    } else {
      setShowPayoutModal(true);
    }
  };

  const handleSubmitKyc = () => {
    setKycStep(3);
    setKycStatus('pending');
    setTimeout(() => {
      setShowKycModal(false);
      setKycStep(1);
    }, 3000);
  };

  const handleRequestPayout = () => {
    if (Number(payoutAmount) >= minPayout && Number(payoutAmount) <= availableBalance) {
      alert(`Berhasil mengajukan penarikan sebesar ${formatCurrency(Number(payoutAmount))}`);
      setShowPayoutModal(false);
      setPayoutAmount('');
    } else {
      alert('Jumlah tidak valid atau kurang dari batas minimum.');
    }
  };

  return (
    <div className="min-h-screen bg-surface pb-20 lg:pb-8 page-enter relative">
      <div className="flex items-center justify-between px-4 md:px-8 py-3 bg-white border-b border-border/30 max-w-6xl mx-auto">
        <button onClick={() => navigate(-1)} className="p-1 text-text-secondary hover:text-primary"><ArrowLeft size={22} /></button>
        <h1 className="font-heading font-bold text-lg">Financial Hub</h1>
        <div className="w-8" />
      </div>

      <div className="flex border-b border-border bg-white px-5 md:px-8 max-w-6xl mx-auto">
        {['Overview', 'Riwayat Penarikan'].map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`flex-1 max-w-[200px] pb-3 pt-3 text-sm font-medium border-b-2 transition-colors ${activeTab === tab ? 'text-primary border-primary' : 'text-text-muted border-transparent'}`}>
            {tab}
          </button>
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-5 md:px-8 pt-6">
        {activeTab === 'Overview' ? (
          <div className="lg:grid lg:grid-cols-3 lg:gap-6">
            <div className="lg:col-span-2">
              {/* KYC Alert Banner */}
              {kycStatus === 'not_started' && (
                 <div className="mb-6 bg-accent/10 border border-accent/20 rounded-xl p-4 flex items-start gap-3 animate-fade-in">
                    <AlertCircle className="text-accent shrink-0 mt-0.5" />
                    <div className="flex-1">
                       <h3 className="font-bold text-accent-dark">Verifikasi Identitas (KYC) Diperlukan</h3>
                       <p className="text-sm text-accent-dark/80 mt-1">Anda harus menyelesaikan verifikasi identitas untuk dapat menarik penghasilan dari penjualan kursus Anda.</p>
                       <button onClick={() => setShowKycModal(true)} className="mt-3 px-4 py-2 bg-accent text-white text-sm font-bold rounded-lg hover:bg-accent-dark transition-colors">
                          Mulai Verifikasi
                       </button>
                    </div>
                 </div>
              )}
              {kycStatus === 'pending' && (
                 <div className="mb-6 bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3 animate-fade-in">
                    <History className="text-blue-500 shrink-0 mt-0.5" />
                    <div>
                       <h3 className="font-bold text-blue-700">Verifikasi Dalam Proses</h3>
                       <p className="text-sm text-blue-600 mt-1">Dokumen Anda sedang ditinjau oleh tim admin. Proses ini memakan waktu 1-2 hari kerja.</p>
                    </div>
                 </div>
              )}

              {/* Advanced Wallet Card */}
              <div className="bg-gradient-to-br from-primary to-[#063344] rounded-2xl p-6 text-white shadow-xl shadow-primary/10 relative overflow-hidden">
                {/* Decorative circles */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                   <div>
                     <p className="text-sm text-white/70 font-medium">Saldo Tersedia (Siap Ditarik)</p>
                     <div className="flex items-center gap-3 mt-1">
                       <p className="text-3xl md:text-5xl font-heading font-bold tracking-tight">{formatCurrency(availableBalance)}</p>
                     </div>
                     <div className="flex items-center gap-2 mt-4 text-sm text-white/80 bg-white/10 w-fit px-3 py-1.5 rounded-lg backdrop-blur-sm">
                        <Clock size={16} /> Saldo Tertunda: <span className="font-bold text-white">{formatCurrency(pendingBalance)}</span>
                     </div>
                   </div>
                   
                   <div className="flex flex-col gap-3 min-w-[200px]">
                     <button 
                       onClick={handleTarikDana}
                       className="w-full py-3 bg-accent text-white font-bold rounded-xl hover:bg-accent-dark transition-transform active:scale-95 shadow-lg shadow-accent/30 flex items-center justify-center gap-2"
                     >
                       <DollarSign size={20} /> Tarik Dana
                     </button>
                     <button onClick={() => setActiveTab('Riwayat Penarikan')} className="w-full py-3 bg-white/10 text-white font-medium rounded-xl hover:bg-white/20 transition-colors backdrop-blur-sm border border-white/20">
                       Riwayat Penarikan
                     </button>
                   </div>
                </div>
              </div>

              {/* Chart */}
              <div className="mt-8 bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-border/50">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <h2 className="font-heading font-bold text-lg md:text-xl">Analitik Pendapatan Kotor</h2>
                  <div className="flex gap-2 bg-surface-input p-1 rounded-xl">
                    {periods.map((p) => (
                      <button key={p} onClick={() => setPeriod(p)}
                        className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${period === p ? 'bg-white text-text-primary shadow-sm' : 'text-text-secondary hover:text-text-primary'}`}>
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="h-[250px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorRev2" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#0A4D68" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#0A4D68" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} dy={10} />
                      <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}k`} />
                      <Tooltip 
                         formatter={(value: any) => [`Rp ${Number(value).toLocaleString()}`, 'Pendapatan']} 
                         contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                      />
                      <Area type="monotone" dataKey="revenue" stroke="#0A4D68" strokeWidth={3} fill="url(#colorRev2)" animationDuration={1500} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-1 mt-6 lg:mt-0 flex flex-col gap-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-border/50">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3"><ShoppingCart size={20} className="text-primary" /></div>
                  <span className="text-xs font-medium text-text-secondary">Siswa Aktif</span>
                  <p className="font-heading text-2xl font-bold mt-1">1,234</p>
                  <div className="flex items-center gap-1 mt-2 bg-success/10 w-fit px-2 py-0.5 rounded text-success"><TrendingUp size={12} /><span className="text-[10px] font-bold">+15.3%</span></div>
                </div>
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-border/50">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mb-3"><CheckCircle2 size={20} className="text-accent" /></div>
                  <span className="text-xs font-medium text-text-secondary">Tingkat Penyelesaian</span>
                  <p className="font-heading text-2xl font-bold mt-1">42%</p>
                  <div className="flex items-center gap-1 mt-2 bg-success/10 w-fit px-2 py-0.5 rounded text-success"><TrendingUp size={12} /><span className="text-[10px] font-bold">+5.2%</span></div>
                </div>
              </div>

              {/* Top Courses */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-border/50 flex-1">
                <div className="flex items-center justify-between mb-4">
                   <h2 className="font-heading font-bold text-base">Distribusi Pendapatan</h2>
                   <button className="text-sm font-medium text-primary hover:underline">Lihat Semua</button>
                </div>
                <div className="flex flex-col gap-4">
                  {topCourses.map((course, i) => (
                    <div key={course.title} className="flex items-center justify-between group">
                      <div className="flex items-center gap-3">
                         <div className="w-10 h-10 rounded-lg bg-surface-input flex items-center justify-center font-bold text-text-secondary group-hover:bg-primary group-hover:text-white transition-colors">
                            {i + 1}
                         </div>
                         <div>
                            <p className="font-semibold text-sm line-clamp-1">{course.title}</p>
                            <p className="text-xs text-text-muted mt-0.5">{course.soldCount} penjualan</p>
                         </div>
                      </div>
                      <div className="text-right">
                         <p className="font-bold text-sm text-text-primary">{course.revenue}</p>
                         <div className="flex items-center gap-1 justify-end mt-0.5">
                            <TrendingUp size={12} className="text-success" />
                            <span className="text-[10px] font-bold text-success">{course.growth}</span>
                         </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-border/50">
             <h2 className="font-heading font-bold text-xl mb-6">Riwayat Penarikan Dana</h2>
             <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                   <thead>
                      <tr className="border-b border-border text-sm text-text-secondary">
                         <th className="pb-3 font-medium">ID Transaksi</th>
                         <th className="pb-3 font-medium">Tanggal</th>
                         <th className="pb-3 font-medium">Jumlah</th>
                         <th className="pb-3 font-medium">Status</th>
                      </tr>
                   </thead>
                   <tbody>
                      {payoutHistory.map((item) => (
                         <tr key={item.id} className="border-b border-border/50 last:border-0 hover:bg-surface/50">
                            <td className="py-4 font-mono text-sm">{item.id}</td>
                            <td className="py-4 text-sm">{item.date}</td>
                            <td className="py-4 font-bold">{formatCurrency(item.amount)}</td>
                            <td className="py-4">
                               <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                  item.status === 'Success' ? 'bg-success/10 text-success' :
                                  item.status === 'Processing' ? 'bg-accent/10 text-accent' :
                                  'bg-error/10 text-error'
                               }`}>
                                  {item.status}
                               </span>
                            </td>
                         </tr>
                      ))}
                      {payoutHistory.length === 0 && (
                         <tr>
                            <td colSpan={4} className="py-8 text-center text-text-muted">Belum ada riwayat penarikan.</td>
                         </tr>
                      )}
                   </tbody>
                </table>
             </div>
          </div>
        )}
      </div>

      {/* KYC Multi-Step Modal */}
      {showKycModal && (
         <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity" onClick={() => setShowKycModal(false)} />
            <div className="bg-white rounded-3xl w-full max-w-xl z-10 overflow-hidden shadow-2xl animate-fade-in flex flex-col max-h-[90vh]">
               <div className="bg-surface-input px-6 py-4 border-b border-border flex items-center justify-between shrink-0">
                  <h2 className="font-heading font-bold text-lg">Verifikasi Identitas</h2>
                  <button onClick={() => setShowKycModal(false)} className="text-text-secondary hover:text-text-primary">Tutup</button>
               </div>
               
               <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">
                  {/* Progress Indicator */}
                  <div className="flex items-center justify-between mb-8 relative">
                     <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-border -z-10" />
                     {[1, 2, 3].map((step) => (
                        <div key={step} className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                           kycStep === step ? 'bg-primary text-white ring-4 ring-primary/20' :
                           kycStep > step ? 'bg-success text-white' : 'bg-surface-input text-text-muted border border-border'
                        }`}>
                           {kycStep > step ? <CheckCircle2 size={16} /> : step}
                        </div>
                     ))}
                  </div>

                  {kycStep === 1 && (
                     <div className="animate-fade-in space-y-4">
                        <h3 className="font-bold text-lg mb-2">Informasi Pribadi & Bank</h3>
                        <div>
                           <label className="block text-sm font-medium text-text-secondary mb-1">Nama Lengkap (Sesuai KTP)</label>
                           <input type="text" className="w-full border border-border rounded-xl p-3 bg-surface focus:outline-none focus:border-primary" placeholder="Masukkan nama lengkap" />
                        </div>
                        <div>
                           <label className="block text-sm font-medium text-text-secondary mb-1">Nomor Induk Kependudukan (NIK)</label>
                           <input type="text" className="w-full border border-border rounded-xl p-3 bg-surface focus:outline-none focus:border-primary" placeholder="16 digit NIK" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                           <div>
                              <label className="block text-sm font-medium text-text-secondary mb-1">Bank</label>
                              <select className="w-full border border-border rounded-xl p-3 bg-surface focus:outline-none focus:border-primary">
                                 <option>BCA</option>
                                 <option>Mandiri</option>
                                 <option>BNI</option>
                                 <option>BRI</option>
                              </select>
                           </div>
                           <div>
                              <label className="block text-sm font-medium text-text-secondary mb-1">Nomor Rekening</label>
                              <input type="text" className="w-full border border-border rounded-xl p-3 bg-surface focus:outline-none focus:border-primary" placeholder="No. Rekening" />
                           </div>
                        </div>
                        <button onClick={() => setKycStep(2)} className="w-full py-3.5 bg-primary text-white font-bold rounded-xl mt-4 hover:bg-primary-dark transition-colors">Lanjutkan</button>
                     </div>
                  )}

                  {kycStep === 2 && (
                     <div className="animate-fade-in space-y-6">
                        <h3 className="font-bold text-lg mb-2">Unggah Dokumen Identitas</h3>
                        
                        <div className="border-2 border-dashed border-border rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-surface-input transition-colors cursor-pointer group">
                           <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform"><FileText className="text-primary" /></div>
                           <p className="font-bold text-sm text-text-primary">Unggah Foto KTP</p>
                           <p className="text-xs text-text-muted mt-1">Format JPG, PNG max 5MB</p>
                        </div>

                        <div className="border-2 border-dashed border-border rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-surface-input transition-colors cursor-pointer group">
                           <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform"><UploadCloud className="text-primary" /></div>
                           <p className="font-bold text-sm text-text-primary">Unggah Selfie dengan KTP</p>
                           <p className="text-xs text-text-muted mt-1">Pastikan wajah dan KTP terlihat jelas</p>
                        </div>

                        <div className="flex gap-3 mt-4">
                           <button onClick={() => setKycStep(1)} className="px-6 py-3.5 bg-surface-input text-text-primary font-bold rounded-xl hover:bg-border transition-colors">Kembali</button>
                           <button onClick={handleSubmitKyc} className="flex-1 py-3.5 bg-primary text-white font-bold rounded-xl hover:bg-primary-dark transition-colors">Kirim Dokumen</button>
                        </div>
                     </div>
                  )}

                  {kycStep === 3 && (
                     <div className="animate-fade-in flex flex-col items-center justify-center py-10 text-center">
                        <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mb-6">
                           <CheckCircle2 size={40} className="text-success" />
                        </div>
                        <h3 className="font-heading font-bold text-2xl mb-2">Dokumen Terkirim!</h3>
                        <p className="text-text-secondary max-w-sm">Terima kasih. Tim admin kami akan meninjau dokumen Anda dalam waktu 1-2 hari kerja.</p>
                     </div>
                  )}
               </div>
            </div>
         </div>
      )}

      {/* Payout Request Modal */}
      {showPayoutModal && (
         <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity" onClick={() => setShowPayoutModal(false)} />
            <div className="bg-white rounded-3xl w-full max-w-md z-10 overflow-hidden shadow-2xl animate-fade-in">
               <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                     <h2 className="font-heading font-bold text-xl">Tarik Dana</h2>
                     <button onClick={() => setShowPayoutModal(false)} className="text-text-secondary hover:text-text-primary">Tutup</button>
                  </div>
                  
                  <div className="bg-surface-input rounded-xl p-4 mb-6">
                     <p className="text-sm text-text-secondary mb-1">Saldo Tersedia</p>
                     <p className="font-heading font-bold text-2xl text-primary">{formatCurrency(availableBalance)}</p>
                  </div>

                  <div className="mb-6">
                     <label className="block text-sm font-medium text-text-secondary mb-2">Jumlah Penarikan (Minimal {formatCurrency(minPayout)})</label>
                     <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-text-muted">Rp</span>
                        <input 
                           type="number" 
                           value={payoutAmount}
                           onChange={(e) => setPayoutAmount(e.target.value)}
                           className="w-full border border-border rounded-xl py-3 pl-12 pr-4 bg-surface focus:outline-none focus:border-primary text-lg font-bold" 
                           placeholder="0"
                        />
                     </div>
                  </div>

                  <button 
                     onClick={handleRequestPayout}
                     disabled={!payoutAmount || Number(payoutAmount) < minPayout || Number(payoutAmount) > availableBalance}
                     className="w-full py-4 bg-accent text-white font-bold rounded-xl hover:bg-accent-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                     Ajukan Penarikan
                  </button>
               </div>
            </div>
         </div>
      )}
    </div>
  );
};

export default Pendapatan;
