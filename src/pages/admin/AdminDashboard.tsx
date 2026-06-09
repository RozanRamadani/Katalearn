import React, { useState, useEffect } from 'react';
import {
  FileText,
  Wallet,
  DollarSign,
  UserPlus,
  TrendingUp,
  TrendingDown,
  Clock,
  FileCheck,
  ShoppingCart,
  UserCheck,
  Server,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  adminStats,
  adminRevenueData7d,
  adminRevenueData30d,
  adminRevenueData90d,
  systemLogs,
} from '../../data/adminMockData';
import type { AdminRevenueData } from '../../types/admin';

const formatCurrency = (val: number) => {
  if (val >= 1000000) return `Rp ${(val / 1000000).toFixed(1)}jt`;
  if (val >= 1000) return `Rp ${(val / 1000).toFixed(0)}rb`;
  return `Rp ${val}`;
};

const formatFullCurrency = (val: number) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val);
};

// ========== Stat Card ==========
interface StatCardProps {
  label: string;
  value: string | number;
  change: number;
  icon: React.ReactNode;
  iconBg: string;
  loading?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, change, icon, iconBg, loading }) => {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-border animate-pulse">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-gray-200" />
          <div className="w-16 h-5 rounded bg-gray-200" />
        </div>
        <div className="w-24 h-8 rounded bg-gray-200 mb-1" />
        <div className="w-32 h-4 rounded bg-gray-200" />
      </div>
    );
  }

  const isPositive = change >= 0;

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-border card-hover group">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${iconBg} transition-transform group-hover:scale-110`}>
          {icon}
        </div>
        <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
          isPositive ? 'bg-green-50 text-success' : 'bg-red-50 text-error'
        }`}>
          {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          <span>{isPositive ? '+' : ''}{change}%</span>
        </div>
      </div>
      <p className="text-2xl font-heading font-bold text-text-primary">{value}</p>
      <p className="text-sm text-text-muted mt-1">{label}</p>
    </div>
  );
};

// ========== Custom Tooltip ==========
const ChartTooltip: React.FC<{ active?: boolean; payload?: { value: number; payload: AdminRevenueData }[]; label?: string }> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-primary text-white px-4 py-3 rounded-xl shadow-xl text-sm">
        <p className="font-semibold mb-1">{label}</p>
        <p className="text-accent font-bold">{formatFullCurrency(payload[0].value)}</p>
        <p className="text-white/60 text-xs mt-1">{payload[0].payload.transactions} transaksi</p>
      </div>
    );
  }
  return null;
};

// ========== Log Icon ==========
const LogIcon: React.FC<{ type: string }> = ({ type }) => {
  const iconMap: Record<string, { icon: React.ReactNode; bg: string }> = {
    content: { icon: <FileCheck size={14} className="text-blue-600" />, bg: 'bg-blue-100' },
    transaction: { icon: <ShoppingCart size={14} className="text-green-600" />, bg: 'bg-green-100' },
    user: { icon: <UserCheck size={14} className="text-purple-600" />, bg: 'bg-purple-100' },
    system: { icon: <Server size={14} className="text-gray-600" />, bg: 'bg-gray-100' },
  };
  const { icon, bg } = iconMap[type] || iconMap.system;
  return <div className={`w-8 h-8 rounded-lg ${bg} flex items-center justify-center shrink-0`}>{icon}</div>;
};

// ========== Main Dashboard ==========
const AdminDashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('7d');

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const revenueDataMap = {
    '7d': adminRevenueData7d,
    '30d': adminRevenueData30d,
    '90d': adminRevenueData90d,
  };

  const stats = [
    { label: 'Pending Content', value: adminStats.pendingContent, change: adminStats.pendingContentChange, icon: <FileText size={22} className="text-blue-600" />, iconBg: 'bg-blue-50' },
    { label: 'Pending Payouts', value: adminStats.pendingPayouts, change: adminStats.pendingPayoutsChange, icon: <Wallet size={22} className="text-purple-600" />, iconBg: 'bg-purple-50' },
    { label: '24h Revenue', value: formatCurrency(adminStats.revenue24h), change: adminStats.revenueChange, icon: <DollarSign size={22} className="text-accent" />, iconBg: 'bg-orange-50' },
    { label: 'New Users', value: adminStats.newUsers, change: adminStats.newUsersChange, icon: <UserPlus size={22} className="text-green-600" />, iconBg: 'bg-green-50' },
  ];

  return (
    <div className="p-4 lg:p-8 page-enter">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <StatCard key={i} {...stat} loading={loading} />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="xl:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-border">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <div>
              <h2 className="text-lg font-heading font-bold text-text-primary">Revenue Analytics</h2>
              <p className="text-sm text-text-muted">Platform revenue overview</p>
            </div>
            <div className="flex bg-surface-input rounded-xl p-1 gap-1">
              {(['7d', '30d', '90d'] as const).map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 ${
                    timeRange === range
                      ? 'bg-primary text-white shadow-md'
                      : 'text-text-muted hover:text-text-primary'
                  }`}
                >
                  {range === '7d' ? '7 Days' : range === '30d' ? '30 Days' : '90 Days'}
                </button>
              ))}
            </div>
          </div>

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueDataMap[timeRange]} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FF7B1C" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#FF7B1C" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8ECF0" vertical={false} />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 12, fill: '#9BA8B5' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: '#9BA8B5' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(val) => formatCurrency(val)}
                />
                <Tooltip content={<ChartTooltip />} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#FF7B1C"
                  strokeWidth={3}
                  fill="url(#revenueGradient)"
                  dot={{ r: 4, fill: '#FF7B1C', stroke: '#fff', strokeWidth: 2 }}
                  activeDot={{ r: 6, fill: '#FF7B1C', stroke: '#fff', strokeWidth: 3 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity Log */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-border">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-lg font-heading font-bold text-text-primary">Activity Log</h2>
              <p className="text-sm text-text-muted">Recent system events</p>
            </div>
            <Clock size={18} className="text-text-muted" />
          </div>

          <div className="space-y-4">
            {systemLogs.map((log, i) => (
              <div
                key={log.id}
                className="flex gap-3 animate-fade-in"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <LogIcon type={log.type} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-text-primary leading-snug">{log.message}</p>
                  <p className="text-xs text-text-muted mt-1">{log.relativeTime}</p>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full mt-5 py-2.5 text-sm font-semibold text-primary hover:bg-primary/5 rounded-xl transition-colors">
            View All Logs →
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
