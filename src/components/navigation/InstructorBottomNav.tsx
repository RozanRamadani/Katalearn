import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, FileText, DollarSign, User, BookOpen, Bell, Ticket, MessageSquare } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const navItems = [
  { path: '/instructor', icon: Home, label: 'Home' },
  { path: '/instructor/konten', icon: FileText, label: 'Konten' },
  { path: '/instructor/pendapatan', icon: DollarSign, label: 'Pendapatan' },
  { path: '/instructor/profil', icon: User, label: 'Profil' },
];

const InstructorBottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const isActive = (path: string) => {
    if (path === '/instructor') return location.pathname === '/instructor';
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
                id={`nav-instructor-${item.label.toLowerCase()}`}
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
        <div className="px-6 py-6 border-b border-border">
          <div className="flex items-center gap-3">
            <BookOpen size={28} className="text-primary" strokeWidth={2} />
            <h1 className="font-heading text-xl font-bold text-primary">KataLearn</h1>
          </div>
          <span className="inline-block mt-2 text-xs bg-accent/10 text-accent font-medium px-2 py-0.5 rounded-full">
            Mode Instruktur
          </span>
        </div>

        <div className="px-5 py-4 border-b border-border/50">
          <div className="flex items-center gap-3">
            <img
              src={user?.photoUrl || ''}
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover border-2 border-border"
            />
            <div className="min-w-0">
              <p className="font-semibold text-sm truncate">{user?.name || 'Instruktur'}</p>
              <p className="text-xs text-text-muted truncate">{user?.email || ''}</p>
            </div>
          </div>
        </div>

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

        <div className="px-3 py-4 border-t border-border flex flex-col gap-1">
          <button
            onClick={() => navigate('/instructor/qna')}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-secondary hover:bg-surface-input transition-all"
          >
            <MessageSquare size={20} />
            <span className="text-sm">Tanya Jawab</span>
          </button>
          <button
            onClick={() => navigate('/instructor/kupon')}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-secondary hover:bg-surface-input transition-all"
          >
            <Ticket size={20} />
            <span className="text-sm">Kelola Kupon</span>
          </button>
          <button
            onClick={() => navigate('/instructor/notifikasi')}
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

export default InstructorBottomNav;
