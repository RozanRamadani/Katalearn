import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Search, BookOpen, FileText, User, ShoppingCart, Bell } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';

const navItems = [
  { path: '/student', icon: Home, label: 'Home' },
  { path: '/student/katalog', icon: Search, label: 'Katalog' },
  { path: '/student/kursus-saya', icon: BookOpen, label: 'Kursus Saya' },
  { path: '/student/artikel', icon: FileText, label: 'Artikel' },
  { path: '/student/profil', icon: User, label: 'Profil' },
];

const StudentBottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { itemCount } = useCart();

  const isActive = (path: string) => {
    if (path === '/student') return location.pathname === '/student';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Mobile/Tablet: Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 w-full bg-white border-t border-border z-50">
        <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <button
                key={item.path}
                id={`nav-${item.label.toLowerCase().replace(' ', '-')}`}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center justify-center gap-0.5 flex-1 h-full transition-colors ${
                  active ? 'text-primary' : 'text-text-muted'
                }`}
              >
                <item.icon size={22} strokeWidth={active ? 2.5 : 1.8} />
                <span className={`text-[10px] ${active ? 'font-semibold' : 'font-medium'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Desktop: Sidebar Nav */}
      <aside className="hidden lg:flex desktop-sidebar flex-col bg-white border-r border-border">
        {/* Logo */}
        <div className="px-6 py-6 border-b border-border">
          <div className="flex items-center gap-3">
            <BookOpen size={28} className="text-primary" strokeWidth={2} />
            <h1 className="font-heading text-xl font-bold text-primary">KataLearn</h1>
          </div>
        </div>

        {/* Profile */}
        <div className="px-5 py-4 border-b border-border/50">
          <div className="flex items-center gap-3">
            <img
              src={user?.photoUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'}
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover border-2 border-border"
            />
            <div className="min-w-0">
              <p className="font-semibold text-sm truncate">{user?.name || 'User'}</p>
              <p className="text-xs text-text-muted truncate">{user?.email || ''}</p>
            </div>
          </div>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
                  active
                    ? 'bg-primary/8 text-primary font-semibold'
                    : 'text-text-secondary hover:bg-surface-input hover:text-text-primary'
                }`}
              >
                <item.icon size={20} strokeWidth={active ? 2.2 : 1.8} />
                <span className="text-sm">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom actions */}
        <div className="px-3 py-4 border-t border-border flex flex-col gap-1">
          <button
            onClick={() => navigate('/student/keranjang')}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-secondary hover:bg-surface-input transition-all"
          >
            <div className="relative">
              <ShoppingCart size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-accent rounded-full text-[9px] text-white font-bold flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </div>
            <span className="text-sm">Keranjang</span>
          </button>
          <button
            onClick={() => navigate('/student/notifikasi')}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-secondary hover:bg-surface-input transition-all"
          >
            <Bell size={20} />
            <span className="text-sm">Notifikasi</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default StudentBottomNav;
