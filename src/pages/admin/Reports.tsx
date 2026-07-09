import React, { useState } from 'react';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import { TrendingUp, Award, BookOpen } from 'lucide-react';
import { salesTrends, topInstructors, topCoursesReport } from '../../data/adminMockData';

const formatCurrency = (val: number) => {
  if (val >= 1000000000) return `Rp ${(val / 1000000000).toFixed(1)}M`;
  if (val >= 1000000) return `Rp ${(val / 1000000).toFixed(1)}jt`;
  if (val >= 1000) return `Rp ${(val / 1000).toFixed(0)}rb`;
  return `Rp ${val}`;
};

const COLORS = ['#FF7B1C', '#0A4D68', '#22C55E', '#8B5CF6', '#EC4899', '#F59E0B'];

type TabKey = 'sales' | 'instructors' | 'courses';

const Reports: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('sales');

  const tabs: { key: TabKey; label: string; icon: React.ReactNode }[] = [
    { key: 'sales', label: 'Sales Trends', icon: <TrendingUp size={16} /> },
    { key: 'instructors', label: 'Top Instructors', icon: <Award size={16} /> },
    { key: 'courses', label: 'Top 10 Courses', icon: <BookOpen size={16} /> },
  ];

  return (
    <div className="p-4 lg:p-8 page-enter">
      {/* Tabs */}
      <div className="flex gap-1 bg-surface-input rounded-xl p-1 mb-6 overflow-x-auto scrollbar-hide">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${
              activeTab === tab.key ? 'bg-white text-primary shadow-sm' : 'text-text-muted hover:text-text-primary'
            }`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* ===== Sales Trends ===== */}
      {activeTab === 'sales' && (
        <div className="animate-fade-in">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Sales Count */}
            <div className="bg-white rounded-2xl p-6 border border-border shadow-sm">
              <h3 className="text-base font-heading font-bold text-text-primary mb-1">Monthly Sales Count</h3>
              <p className="text-sm text-text-muted mb-5">Total number of transactions per month</p>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={salesTrends} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8ECF0" vertical={false} />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9BA8B5' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#9BA8B5' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{ background: '#0A4D68', color: '#fff', border: 'none', borderRadius: '12px', fontSize: '13px' }}
                      itemStyle={{ color: '#FF7B1C' }}
                      labelStyle={{ color: '#fff', fontWeight: 600 }}
                    />
                    <Bar dataKey="sales" radius={[8, 8, 0, 0]}>
                      {salesTrends.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Revenue Trend */}
            <div className="bg-white rounded-2xl p-6 border border-border shadow-sm">
              <h3 className="text-base font-heading font-bold text-text-primary mb-1">Revenue Trend</h3>
              <p className="text-sm text-text-muted mb-5">Monthly revenue over time</p>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={salesTrends} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8ECF0" vertical={false} />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9BA8B5' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#9BA8B5' }} axisLine={false} tickLine={false} tickFormatter={(val) => formatCurrency(val)} />
                    <Tooltip
                      contentStyle={{ background: '#0A4D68', color: '#fff', border: 'none', borderRadius: '12px', fontSize: '13px' }}
                      formatter={(value: any) => [formatCurrency(Number(value)), 'Revenue']}
                      labelStyle={{ color: '#fff', fontWeight: 600 }}
                    />
                    <Line type="monotone" dataKey="revenue" stroke="#FF7B1C" strokeWidth={3} dot={{ r: 5, fill: '#FF7B1C', stroke: '#fff', strokeWidth: 2 }} activeDot={{ r: 7 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===== Top Instructors ===== */}
      {activeTab === 'instructors' && (
        <div className="animate-fade-in space-y-3">
          {topInstructors.map((inst, i) => (
            <div
              key={inst.id}
              className="bg-white rounded-2xl border border-border p-5 card-hover animate-fade-in"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="flex items-center gap-4">
                <div className="relative">
                  <span className="absolute -top-1 -left-1 w-6 h-6 rounded-full bg-accent text-white text-xs font-bold flex items-center justify-center shadow-md">
                    {i + 1}
                  </span>
                  <img src={inst.photo} alt={inst.name} className="w-12 h-12 rounded-xl object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-text-primary">{inst.name}</p>
                  <p className="text-xs text-text-muted">{inst.coursesCount} courses • ⭐ {inst.rating}</p>
                </div>
                <div className="grid grid-cols-2 gap-4 text-right">
                  <div>
                    <p className="text-sm font-bold text-accent">{inst.totalSales}</p>
                    <p className="text-xs text-text-muted">Sales</p>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-text-primary">{formatCurrency(inst.totalRevenue)}</p>
                    <p className="text-xs text-text-muted">Revenue</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ===== Top 10 Courses ===== */}
      {activeTab === 'courses' && (
        <div className="animate-fade-in">
          <div className="bg-white rounded-2xl border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-surface-input border-b border-border">
                    <th className="text-left text-xs font-semibold text-text-muted px-5 py-3 uppercase tracking-wider w-8">#</th>
                    <th className="text-left text-xs font-semibold text-text-muted px-5 py-3 uppercase tracking-wider">Course</th>
                    <th className="text-left text-xs font-semibold text-text-muted px-5 py-3 uppercase tracking-wider hidden md:table-cell">Instructor</th>
                    <th className="text-right text-xs font-semibold text-text-muted px-5 py-3 uppercase tracking-wider">Sales</th>
                    <th className="text-right text-xs font-semibold text-text-muted px-5 py-3 uppercase tracking-wider hidden md:table-cell">Revenue</th>
                    <th className="text-center text-xs font-semibold text-text-muted px-5 py-3 uppercase tracking-wider hidden sm:table-cell">Rating</th>
                  </tr>
                </thead>
                <tbody>
                  {topCoursesReport.map((course, i) => (
                    <tr
                      key={course.id}
                      className="border-b border-border last:border-0 hover:bg-surface-input/50 transition-colors animate-fade-in"
                      style={{ animationDelay: `${i * 50}ms` }}
                    >
                      <td className="px-5 py-3.5">
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          i < 3 ? 'bg-accent text-white' : 'bg-surface-input text-text-muted'
                        }`}>{i + 1}</span>
                      </td>
                      <td className="px-5 py-3.5 text-sm font-semibold text-text-primary">{course.title}</td>
                      <td className="px-5 py-3.5 text-sm text-text-muted hidden md:table-cell">{course.instructorName}</td>
                      <td className="px-5 py-3.5 text-sm font-bold text-text-primary text-right">{course.sales.toLocaleString('id-ID')}</td>
                      <td className="px-5 py-3.5 text-sm font-medium text-text-secondary text-right hidden md:table-cell">{formatCurrency(course.revenue)}</td>
                      <td className="px-5 py-3.5 text-center hidden sm:table-cell">
                        <span className="text-sm text-amber-600 font-semibold">⭐ {course.rating}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;
