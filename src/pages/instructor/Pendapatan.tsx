import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, TrendingUp, DollarSign, ShoppingCart, Users } from 'lucide-react';
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { revenueData, topCourses } from '../../data/mockData';
import { formatCurrency } from '../../utils/format';

const Pendapatan: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Pendapatan');
  const [period, setPeriod] = useState('7 Hari');
  const periods = ['7 Hari', '30 Hari', '90 Hari', 'Semua'];

  return (
    <div className="min-h-screen bg-surface pb-20 lg:pb-8 page-enter">
      <div className="flex items-center justify-between px-4 md:px-8 py-3 bg-white border-b border-border/30">
        <button onClick={() => navigate(-1)} className="p-1 lg:hidden"><ArrowLeft size={22} /></button>
        <h1 className="font-heading font-semibold text-base md:text-lg">Pendapatan & Analitik</h1>
        <div className="w-8 lg:hidden" />
      </div>

      <div className="flex border-b border-border bg-white px-5 md:px-8 max-w-5xl mx-auto">
        {['Pendapatan', 'Analitik'].map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`flex-1 max-w-[200px] pb-3 pt-3 text-sm font-medium border-b-2 transition-colors ${activeTab === tab ? 'text-primary border-primary' : 'text-text-muted border-transparent'}`}>
            {tab}
          </button>
        ))}
      </div>

      <div className="max-w-5xl mx-auto px-5 md:px-8 pt-4 lg:grid lg:grid-cols-3 lg:gap-6">
        <div className="lg:col-span-2">
          {/* Period Pills */}
          <div className="flex gap-2 mb-4">
            {periods.map((p) => (
              <button key={p} onClick={() => setPeriod(p)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${period === p ? 'bg-primary text-white' : 'bg-white text-text-secondary border border-border'}`}>
                {p}
              </button>
            ))}
          </div>

          {/* Balance Card */}
          <div className="bg-gradient-to-br from-primary to-primary-dark rounded-xl p-5 md:p-6 text-white animate-fade-in">
            <p className="text-sm text-white/70">Saldo Saat Ini</p>
            <div className="flex items-center gap-3 mt-1">
              <p className="text-3xl md:text-4xl font-bold">{formatCurrency(4200000)}</p>
              <div className="w-12 h-12 bg-white/15 rounded-full flex items-center justify-center"><DollarSign size={24} className="text-white" /></div>
            </div>
            <span className="text-xs text-white/60">✓ Siap ditarik</span>
            <div className="flex gap-3 mt-4">
              <button className="flex-1 py-2.5 bg-white/20 text-white font-semibold rounded-lg text-sm border border-white/30 hover:bg-white/30 transition-colors">Tarik Dana</button>
              <button className="flex-1 py-2.5 bg-white text-primary font-semibold rounded-lg text-sm hover:bg-white/90 transition-colors">Riwayat</button>
            </div>
          </div>

          {/* Chart */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-heading font-bold text-base md:text-lg">Grafik Pendapatan</h2>
              <span className="text-sm text-accent font-medium">30 Hari</span>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRev2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0A4D68" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#0A4D68" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}k`} />
                  <Tooltip formatter={(value: number) => [`Rp ${value.toLocaleString()}`, 'Pendapatan']} />
                  <Area type="monotone" dataKey="revenue" stroke="#0A4D68" strokeWidth={2} fill="url(#colorRev2)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-1">
          {/* Stats */}
          <div className="grid grid-cols-2 gap-3 mt-5 lg:mt-0">
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-1"><span className="text-xs text-text-secondary">Penjualan Bulan Ini</span><ShoppingCart size={14} className="text-text-muted" /></div>
              <p className="font-heading text-xl font-bold">245</p>
              <div className="flex items-center gap-1 mt-1"><TrendingUp size={12} className="text-success" /><span className="text-xs text-success font-medium">+8.2%</span></div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-1"><span className="text-xs text-text-secondary">Pembaca Aktif</span><Users size={14} className="text-text-muted" /></div>
              <p className="font-heading text-xl font-bold">1,234</p>
              <div className="flex items-center gap-1 mt-1"><TrendingUp size={12} className="text-success" /><span className="text-xs text-success font-medium">+15.3%</span></div>
            </div>
          </div>

          {/* Top Courses */}
          <div className="mt-6 pb-4">
            <h2 className="font-heading font-bold text-base mb-3">Kursus Terlaris</h2>
            <div className="flex flex-col gap-3">
              {topCourses.map((course, i) => (
                <div key={course.title} className="bg-white rounded-xl p-4 shadow-sm flex items-center justify-between animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
                  <div><p className="font-semibold text-sm">{course.title}</p><p className="text-xs text-text-muted">{course.soldCount} terjual</p></div>
                  <div className="text-right"><p className="font-bold text-sm text-primary">{course.revenue}</p>
                    <div className="flex items-center gap-1 justify-end"><TrendingUp size={10} className="text-success" /><span className="text-xs text-success">{course.growth}</span></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pendapatan;
