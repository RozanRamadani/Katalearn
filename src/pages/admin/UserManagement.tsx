import React, { useState, useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  flexRender,
  createColumnHelper,
  type SortingState,
} from '@tanstack/react-table';
import { Search, UserX, Eye, LogIn, ChevronUp, ChevronDown, Shield } from 'lucide-react';
import { platformUsers as initialUsers } from '../../data/adminMockData';
import type { PlatformUser } from '../../types/admin';

type FilterTab = 'all' | 'student' | 'instructor' | 'admin' | 'deactivated';

const columnHelper = createColumnHelper<PlatformUser>();

const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<PlatformUser[]>(initialUsers);
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [search, setSearch] = useState('');
  const [sorting, setSorting] = useState<SortingState>([]);
  const [viewUser, setViewUser] = useState<PlatformUser | null>(null);
  const [deactivateUser, setDeactivateUser] = useState<PlatformUser | null>(null);
  const [impersonateUser, setImpersonateUser] = useState<PlatformUser | null>(null);

  const tabs: { key: FilterTab; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: users.length },
    { key: 'student', label: 'Students', count: users.filter(u => u.role === 'student').length },
    { key: 'instructor', label: 'Instructors', count: users.filter(u => u.role === 'instructor').length },
    { key: 'admin', label: 'Admins', count: users.filter(u => u.role === 'admin').length },
    { key: 'deactivated', label: 'Deactivated', count: users.filter(u => u.status === 'deactivated').length },
  ];

  const filteredData = useMemo(() => {
    let data = users;
    if (activeTab === 'deactivated') data = data.filter(u => u.status === 'deactivated');
    else if (activeTab !== 'all') data = data.filter(u => u.role === activeTab && u.status === 'active');
    if (search) data = data.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));
    return data;
  }, [users, activeTab, search]);

  const columns = useMemo(() => [
    columnHelper.display({
      id: 'user',
      header: 'User',
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <img src={row.original.photoUrl} alt={row.original.name} className="w-9 h-9 rounded-lg object-cover" />
          <div>
            <p className="text-sm font-semibold text-text-primary">{row.original.name}</p>
            <p className="text-xs text-text-muted">{row.original.email}</p>
          </div>
        </div>
      ),
    }),
    columnHelper.accessor('role', {
      header: 'Role',
      cell: (info) => (
        <span className={`px-2.5 py-1 rounded-full text-xs font-bold capitalize ${
          info.getValue() === 'admin' ? 'bg-purple-100 text-purple-700' :
          info.getValue() === 'instructor' ? 'bg-blue-100 text-blue-700' :
          'bg-green-100 text-green-700'
        }`}>{info.getValue()}</span>
      ),
    }),
    columnHelper.accessor('status', {
      header: 'Status',
      cell: (info) => (
        <span className={`px-2.5 py-1 rounded-full text-xs font-bold capitalize ${
          info.getValue() === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>{info.getValue()}</span>
      ),
    }),
    columnHelper.accessor('joinDate', {
      header: 'Joined',
      cell: (info) => <span className="text-sm text-text-muted">{info.getValue()}</span>,
    }),
    columnHelper.accessor('lastActive', {
      header: 'Last Active',
      cell: (info) => <span className="text-sm text-text-muted">{info.getValue()}</span>,
    }),
    columnHelper.display({
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div className="flex items-center gap-1">
          <button
            onClick={() => setViewUser(row.original)}
            className="p-1.5 hover:bg-surface-input rounded-lg transition-colors"
            title="View Profile"
          >
            <Eye size={15} className="text-text-muted" />
          </button>
          {row.original.status === 'active' && row.original.role !== 'admin' && (
            <button
              onClick={() => setDeactivateUser(row.original)}
              className="p-1.5 hover:bg-red-50 rounded-lg transition-colors"
              title="Deactivate"
            >
              <UserX size={15} className="text-error" />
            </button>
          )}
          {row.original.role !== 'admin' && (
            <button
              onClick={() => setImpersonateUser(row.original)}
              className="p-1.5 hover:bg-blue-50 rounded-lg transition-colors"
              title="Impersonate"
            >
              <LogIn size={15} className="text-blue-600" />
            </button>
          )}
        </div>
      ),
    }),
  ], []);

  const table = useReactTable({
    data: filteredData,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  const handleDeactivate = () => {
    if (!deactivateUser) return;
    setUsers(prev => prev.map(u => u.id === deactivateUser.id ? { ...u, status: 'deactivated' as const } : u));
    setDeactivateUser(null);
  };

  return (
    <div className="p-4 lg:p-8 page-enter">
      {/* Search */}
      <div className="mb-4">
        <div className="relative max-w-md">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search users..."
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

      {/* TanStack Table */}
      <div className="bg-white rounded-2xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              {table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id} className="bg-surface-input border-b border-border">
                  {headerGroup.headers.map(header => (
                    <th
                      key={header.id}
                      className="text-left text-xs font-semibold text-text-muted px-5 py-3 uppercase tracking-wider cursor-pointer select-none"
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      <div className="flex items-center gap-1">
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        {header.column.getIsSorted() === 'asc' && <ChevronUp size={12} />}
                        {header.column.getIsSorted() === 'desc' && <ChevronDown size={12} />}
                      </div>
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map((row, i) => (
                <tr
                  key={row.id}
                  className="border-b border-border last:border-0 hover:bg-surface-input/50 transition-colors animate-fade-in"
                  style={{ animationDelay: `${i * 40}ms` }}
                >
                  {row.getVisibleCells().map(cell => (
                    <td key={cell.id} className="px-5 py-3.5">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredData.length === 0 && (
          <div className="p-12 text-center">
            <Search size={40} className="mx-auto text-text-muted mb-3" />
            <p className="text-text-secondary font-medium">No users found</p>
          </div>
        )}
      </div>

      {/* ===== View Profile Modal ===== */}
      {viewUser && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setViewUser(null)}>
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-4 mb-6">
              <img src={viewUser.photoUrl} alt={viewUser.name} className="w-16 h-16 rounded-2xl object-cover ring-2 ring-border" />
              <div>
                <h3 className="text-lg font-heading font-bold text-text-primary">{viewUser.name}</h3>
                <p className="text-sm text-text-muted">{viewUser.email}</p>
                <div className="flex gap-2 mt-1.5">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold capitalize ${
                    viewUser.role === 'admin' ? 'bg-purple-100 text-purple-700' :
                    viewUser.role === 'instructor' ? 'bg-blue-100 text-blue-700' :
                    'bg-green-100 text-green-700'
                  }`}>{viewUser.role}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold capitalize ${
                    viewUser.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>{viewUser.status}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-surface-input rounded-xl p-3">
                <p className="text-xs text-text-muted mb-0.5">Joined</p>
                <p className="text-sm font-semibold text-text-primary">{viewUser.joinDate}</p>
              </div>
              <div className="bg-surface-input rounded-xl p-3">
                <p className="text-xs text-text-muted mb-0.5">Last Active</p>
                <p className="text-sm font-semibold text-text-primary">{viewUser.lastActive}</p>
              </div>
              {viewUser.role === 'student' && (
                <>
                  <div className="bg-surface-input rounded-xl p-3">
                    <p className="text-xs text-text-muted mb-0.5">Total Spent</p>
                    <p className="text-sm font-semibold text-text-primary">
                      {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(viewUser.totalSpent || 0)}
                    </p>
                  </div>
                  <div className="bg-surface-input rounded-xl p-3">
                    <p className="text-xs text-text-muted mb-0.5">Courses</p>
                    <p className="text-sm font-semibold text-text-primary">{viewUser.coursesCount || 0}</p>
                  </div>
                </>
              )}
              {viewUser.role === 'instructor' && (
                <>
                  <div className="bg-surface-input rounded-xl p-3">
                    <p className="text-xs text-text-muted mb-0.5">KYC Status</p>
                    <p className={`text-sm font-semibold capitalize ${
                      viewUser.kycStatus === 'verified' ? 'text-success' :
                      viewUser.kycStatus === 'pending' ? 'text-amber-600' : 'text-error'
                    }`}>{viewUser.kycStatus || 'N/A'}</p>
                  </div>
                  <div className="bg-surface-input rounded-xl p-3">
                    <p className="text-xs text-text-muted mb-0.5">Courses</p>
                    <p className="text-sm font-semibold text-text-primary">{viewUser.coursesCount || 0}</p>
                  </div>
                </>
              )}
            </div>

            <button onClick={() => setViewUser(null)} className="w-full py-2.5 text-sm font-semibold text-text-secondary bg-surface-input rounded-xl hover:bg-border transition-colors">
              Close
            </button>
          </div>
        </div>
      )}

      {/* ===== Deactivate Modal ===== */}
      {deactivateUser && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setDeactivateUser(null)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6 animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <UserX size={28} className="text-error" />
            </div>
            <h3 className="text-lg font-heading font-bold text-text-primary text-center mb-2">Deactivate Account?</h3>
            <p className="text-sm text-text-secondary text-center mb-6">
              Deactivate <strong>{deactivateUser.name}</strong>'s account? They will no longer be able to log in.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDeactivateUser(null)} className="flex-1 py-2.5 text-sm font-semibold text-text-secondary bg-surface-input rounded-xl hover:bg-border transition-colors">Cancel</button>
              <button onClick={handleDeactivate} className="flex-1 py-2.5 text-sm font-semibold text-white bg-error hover:bg-error/90 rounded-xl transition-colors">Deactivate</button>
            </div>
          </div>
        </div>
      )}

      {/* ===== Impersonate Modal ===== */}
      {impersonateUser && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setImpersonateUser(null)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6 animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Shield size={28} className="text-blue-600" />
            </div>
            <h3 className="text-lg font-heading font-bold text-text-primary text-center mb-2">Impersonate User</h3>
            <p className="text-sm text-text-secondary text-center mb-4">
              You are about to log in as <strong>{impersonateUser.name}</strong> ({impersonateUser.email}).
            </p>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-6">
              <p className="text-xs text-amber-700 font-medium">⚠️ This session will be logged for audit purposes. All actions performed will be recorded under your admin account.</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setImpersonateUser(null)} className="flex-1 py-2.5 text-sm font-semibold text-text-secondary bg-surface-input rounded-xl hover:bg-border transition-colors">Cancel</button>
              <button
                onClick={() => {
                  alert(`Impersonating ${impersonateUser.name}. Redirecting to /${impersonateUser.role} dashboard...`);
                  setImpersonateUser(null);
                }}
                className="flex-1 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors"
              >
                Start Session
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
