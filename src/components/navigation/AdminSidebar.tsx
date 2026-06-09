import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Shield,
  FileText,
  Users,
  Wallet,
  BarChart3,
  Settings,
  ChevronDown,
  ChevronRight,
  GraduationCap,
  Menu,
  X,
} from 'lucide-react';

interface NavItem {
  label: string;
  path?: string;
  icon: React.ReactNode;
  children?: { label: string; path: string }[];
}

const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={20} /> },
  {
    label: 'Moderation',
    icon: <Shield size={20} />,
    children: [
      { label: 'Content Moderation', path: '/admin/moderation/content' },
      { label: 'Instructor KYC', path: '/admin/moderation/kyc' },
    ],
  },
  {
    label: 'Content Management',
    icon: <FileText size={20} />,
    children: [
      { label: 'Kelola Konten', path: '/admin/content/manage' },
      { label: 'Kategori', path: '/admin/content/categories' },
    ],
  },
  { label: 'User Management', path: '/admin/users', icon: <Users size={20} /> },
  {
    label: 'Financials',
    icon: <Wallet size={20} />,
    children: [
      { label: 'Log Transaksi', path: '/admin/financials/transactions' },
      { label: 'Permintaan Payout', path: '/admin/financials/payouts' },
    ],
  },
  { label: 'Reports', path: '/admin/reports', icon: <BarChart3 size={20} /> },
  { label: 'Settings', path: '/admin/settings', icon: <Settings size={20} /> },
];

const AdminSidebar: React.FC = () => {
  const location = useLocation();
  const [expandedItems, setExpandedItems] = useState<string[]>(['Moderation', 'Content Management', 'Financials']);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleExpand = (label: string) => {
    setExpandedItems(prev =>
      prev.includes(label) ? prev.filter(i => i !== label) : [...prev, label]
    );
  };

  const isActive = (path?: string) => {
    if (!path) return false;
    if (path === '/admin') return location.pathname === '/admin';
    return location.pathname.startsWith(path);
  };

  const isParentActive = (item: NavItem) => {
    if (item.children) {
      return item.children.some(child => location.pathname.startsWith(child.path));
    }
    return false;
  };

  const sidebarContent = (
    <>
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
        <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center shadow-lg">
          <GraduationCap size={22} className="text-white" />
        </div>
        <div>
          <h1 className="text-lg font-heading font-bold text-white tracking-tight">KataLearn</h1>
          <p className="text-[11px] text-white/50 font-medium uppercase tracking-widest">Admin Panel</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto scrollbar-hide">
        {navItems.map((item) => (
          <div key={item.label}>
            {item.children ? (
              <>
                <button
                  onClick={() => toggleExpand(item.label)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group
                    ${isParentActive(item)
                      ? 'text-white bg-white/10'
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                >
                  <span className={`transition-colors ${isParentActive(item) ? 'text-accent' : 'text-white/40 group-hover:text-white/70'}`}>
                    {item.icon}
                  </span>
                  <span className="flex-1 text-left">{item.label}</span>
                  <span className="text-white/30">
                    {expandedItems.includes(item.label) ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                  </span>
                </button>
                {expandedItems.includes(item.label) && (
                  <div className="ml-8 mt-1 space-y-0.5 animate-fade-in">
                    {item.children.map((child) => (
                      <NavLink
                        key={child.path}
                        to={child.path}
                        onClick={() => setMobileOpen(false)}
                        className={`block px-3 py-2 rounded-lg text-[13px] transition-all duration-200
                          ${isActive(child.path)
                            ? 'text-accent font-semibold bg-accent/10'
                            : 'text-white/50 hover:text-white/80 hover:bg-white/5'
                          }`}
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <NavLink
                to={item.path!}
                end={item.path === '/admin'}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group
                  ${isActive(item.path)
                    ? 'text-white bg-gradient-to-r from-accent/20 to-accent/5 shadow-[inset_0_0_0_1px_rgba(255,123,28,0.15)]'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
              >
                <span className={`transition-colors ${isActive(item.path) ? 'text-accent' : 'text-white/40 group-hover:text-white/70'}`}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
                {isActive(item.path) && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                )}
              </NavLink>
            )}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-white/10">
        <div className="bg-gradient-to-br from-accent/20 to-accent/5 rounded-xl p-4">
          <p className="text-white/80 text-xs font-medium">System Status</p>
          <div className="flex items-center gap-2 mt-2">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-success text-xs font-semibold">All Systems Operational</span>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-[60] bg-primary text-white p-2 rounded-xl shadow-lg"
        aria-label="Open menu"
      >
        <Menu size={22} />
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-[70]"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`lg:hidden fixed top-0 left-0 h-full w-[280px] bg-gradient-to-b from-primary to-primary-dark flex flex-col z-[80] transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-4 right-4 text-white/60 hover:text-white p-1"
          aria-label="Close menu"
        >
          <X size={20} />
        </button>
        {sidebarContent}
      </aside>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex desktop-sidebar bg-gradient-to-b from-primary to-primary-dark flex-col shadow-2xl">
        {sidebarContent}
      </aside>
    </>
  );
};

export default AdminSidebar;
