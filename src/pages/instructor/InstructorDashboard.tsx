import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Upload, Plus, Ticket, MessageCircle, TrendingUp, DollarSign, ShoppingCart, Users, Clock } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import SearchBar from '../../components/shared/SearchBar';
import { revenueData, recentActivities } from '../../data/mockData';
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';

const statusColor: Record<string, string> = {
  Disetujui: 'bg-success/10 text-success', Terjual: 'bg-primary/10 text-primary', Pending: 'bg-accent/10 text-accent',
};

const InstructorDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const stats = [
    { icon: DollarSign, label: 'Total Pendapatan', value: 'Rp 4.2jt', growth: '+12.5%' },
    { icon: ShoppingCart, label: 'Total Penjualan', value: '245', growth: '+8.2%' },
    { icon: Users, label: 'Total Pembaca', value: '1,234', growth: '+15.3%' },
    { icon: Clock, label: 'Artikel Pending', value: '3', growth: '' },
  ];

  const quickActions = [
    { icon: Upload, label: 'Upload Artikel', path: '/instructor/konten/artikel/buat', primary: true },
    { icon: Plus, label: 'Tambah Kursus', path: '/instructor/konten/kursus/buat', primary: false },
    { icon: Ticket, label: 'Kelola Kupon', path: '/instructor/kupon', primary: false },
    { icon: MessageCircle, label: 'Q&A Siswa', path: '/instructor/qna', primary: false },
  ];

  return (
    <div className="pb-20 lg:pb-8 page-enter">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary to-primary-dark px-5 md:px-8 pt-12 lg:pt-8 pb-6 rounded-b-3xl lg:rounded-b-none lg:rounded-xl lg:mx-6 lg:mt-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="font-heading text-xl md:text-2xl font-bold text-white">
              Hai, {user?.name?.split(' ')[0] || 'Kurt'}! 👋
            </h1>
            <p className="text-white/70 text-sm md:text-base mt-0.5">Pelajaran apa yang anda bagikan hari ini?</p>
          </div>
          <div className="flex items-center gap-3 lg:hidden">
            <button className="relative" onClick={() => navigate('/instructor/notifikasi')}>
              <Bell size={24} className="text-white" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent rounded-full text-[10px] text-white font-bold flex items-center justify-center">2</span>
            </button>
            <img src={user?.photoUrl || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'}
              alt="Profile" className="w-10 h-10 rounded-full object-cover border-2 border-white/30" />
          </div>
        </div>
        <div className="max-w-xl">
          <SearchBar dark placeholder="Cari kursus atau artikel..." />
        </div>
      </div>

      <div className="lg:grid lg:grid-cols-3 lg:gap-6 lg:px-6 lg:mt-6">
        <div className="lg:col-span-2">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 px-5 lg:px-0 mt-5 lg:mt-0">
            {stats.map((stat, i) => (
              <div key={stat.label} className="bg-white rounded-xl p-4 shadow-sm animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-text-secondary">{stat.label}</span>
                  <stat.icon size={16} className="text-text-muted" />
                </div>
                <p className="font-heading text-xl font-bold text-text-primary">{stat.value}</p>
                {stat.growth && (
                  <div className="flex items-center gap-1 mt-1"><TrendingUp size={12} className="text-success" /><span className="text-xs text-success font-medium">{stat.growth}</span></div>
                )}
              </div>
            ))}
          </div>

          {/* Revenue Chart */}
          <section className="px-5 lg:px-0 mt-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-heading text-lg md:text-xl font-bold">Grafik Pendapatan</h2>
              <span className="text-sm text-accent font-medium">30 Hari</span>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0A4D68" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#0A4D68" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}k`} />
                  <Tooltip formatter={(value: any) => [`Rp ${Number(value).toLocaleString()}`, 'Pendapatan']} />
                  <Area type="monotone" dataKey="revenue" stroke="#0A4D68" strokeWidth={2} fill="url(#colorRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-1">
          {/* Quick Actions */}
          <section className="px-5 lg:px-0 mt-6 lg:mt-0">
            <h2 className="font-heading text-lg font-bold mb-3">Aksi Cepat</h2>
            <div className="grid grid-cols-2 gap-3">
              {quickActions.map((action, i) => (
                <button key={action.label} onClick={() => navigate(action.path)}
                  className={`flex flex-col items-center justify-center gap-2 py-5 rounded-xl border-2 transition-all card-hover animate-fade-in ${action.primary ? 'bg-primary/5 border-primary text-primary' : 'bg-white border-border text-text-primary'}`}
                  style={{ animationDelay: `${i * 0.05}s` }}>
                  <action.icon size={24} />
                  <span className="text-xs font-medium">{action.label}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Recent Activity */}
          <section className="px-5 lg:px-0 mt-6 pb-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-heading text-lg font-bold">Aktivitas Terbaru</h2>
              <button className="text-sm text-accent font-medium">Lihat Semua</button>
            </div>
            <div className="flex flex-col gap-2">
              {recentActivities.map((activity, i) => (
                <div key={activity.id} className="bg-white rounded-xl p-4 shadow-sm flex items-center justify-between animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
                  <div><p className="text-sm font-medium text-text-primary">{activity.title}</p><p className="text-xs text-text-muted mt-0.5">{activity.time}</p></div>
                  <span className={`text-xs font-medium px-3 py-1 rounded-full ${statusColor[activity.status]}`}>{activity.status}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default InstructorDashboard;
