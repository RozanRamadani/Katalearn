import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Bell, ChevronDown, LogOut, User, Search } from 'lucide-react';
import { currentAdmin } from '../../data/adminMockData';

const routeTitles: Record<string, string> = {
  '/admin': 'Mission Control Dashboard',
  '/admin/moderation/content': 'Content Moderation',
  '/admin/moderation/kyc': 'Instructor KYC Verification',
  '/admin/content/manage': 'Kelola Konten',
  '/admin/content/categories': 'Kategori',
  '/admin/users': 'User Management',
  '/admin/financials/transactions': 'Log Transaksi',
  '/admin/financials/payouts': 'Permintaan Payout',
  '/admin/reports': 'Reports & Analytics',
  '/admin/settings': 'Platform Settings',
};

const AdminHeader: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentTitle = routeTitles[location.pathname] || 'Admin Panel';

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleLogout = () => {
    setDropdownOpen(false);
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-border">
      <div className="flex items-center justify-between h-16 px-4 lg:px-8">
        {/* Left — Title */}
        <div className="ml-12 lg:ml-0">
          <h1 className="text-lg lg:text-xl font-heading font-bold text-text-primary">
            {currentTitle}
          </h1>
          <p className="text-xs text-text-muted hidden sm:block">
            {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        {/* Right — Actions */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <button className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-surface-input rounded-lg text-text-muted text-sm hover:bg-border transition-colors">
            <Search size={16} />
            <span>Search...</span>
            <kbd className="text-[10px] bg-white/80 px-1.5 py-0.5 rounded border border-border font-mono">⌘K</kbd>
          </button>

          {/* Notifications */}
          <button className="relative p-2 rounded-xl hover:bg-surface-input transition-colors group" aria-label="Notifications">
            <Bell size={20} className="text-text-secondary group-hover:text-text-primary transition-colors" />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-accent rounded-full border-2 border-white animate-pulse" />
          </button>

          {/* Profile Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl hover:bg-surface-input transition-all duration-200"
            >
              <img
                src={currentAdmin.photoUrl}
                alt={currentAdmin.name}
                className="w-8 h-8 rounded-lg object-cover ring-2 ring-accent/20"
              />
              <div className="hidden sm:block text-left">
                <p className="text-sm font-semibold text-text-primary leading-tight">{currentAdmin.name}</p>
                <p className="text-[11px] text-text-muted">Super Admin</p>
              </div>
              <ChevronDown
                size={14}
                className={`text-text-muted transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-xl border border-border py-2 animate-fade-in z-50">
                <div className="px-4 py-3 border-b border-border">
                  <p className="text-sm font-semibold text-text-primary">{currentAdmin.name}</p>
                  <p className="text-xs text-text-muted">{currentAdmin.email}</p>
                </div>
                <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-text-secondary hover:bg-surface-input transition-colors">
                  <User size={16} />
                  <span>Profile Settings</span>
                </button>
                <hr className="my-1 border-border" />
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-error hover:bg-red-50 transition-colors"
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
