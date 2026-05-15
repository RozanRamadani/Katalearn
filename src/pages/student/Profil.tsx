import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Bookmark, DollarSign, Settings, Award, HelpCircle, ChevronRight } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const menuItems = [
  { icon: BookOpen, label: 'Kursus Saya', path: '/student/kursus-saya' },
  { icon: Bookmark, label: 'Artikel Tersimpan', path: '/student/artikel' },
  { icon: DollarSign, label: 'Riwayat Transaksi', subtitle: 'Lihat semua transaksi', path: '/student/riwayat' },
  { icon: Settings, label: 'Pengaturan Akun', subtitle: 'Kelola profil dan preferensi', path: '/student/pengaturan' },
  { icon: Award, label: 'Sertifikat & Badge', subtitle: 'Pencapaian Anda', path: '/student/sertifikat' },
  { icon: HelpCircle, label: 'Bantuan & Dukungan', subtitle: 'FAQ dan kontak support', path: '#' },
];

const Profil: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout, switchRole } = useAuth();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div className="pb-20 lg:pb-8 page-enter">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary to-primary-dark px-5 md:px-8 pt-12 lg:pt-8 pb-16 lg:pb-20 rounded-b-3xl lg:rounded-b-none lg:rounded-xl lg:mx-6 lg:mt-6">
        <h1 className="font-heading text-lg md:text-xl font-bold text-white">Profil Saya</h1>
      </div>

      <div className="max-w-3xl mx-auto lg:px-6">
        {/* Profile Card */}
        <div className="mx-5 lg:mx-0 -mt-10 bg-white rounded-xl p-5 shadow-md flex items-center gap-4 animate-fade-in">
          <img src={user?.photoUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'}
            alt="Profile" className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border-2 border-border" />
          <div>
            <h2 className="font-heading font-bold text-base md:text-lg">{user?.name || 'Liam Gallagher'}</h2>
            <p className="text-sm text-text-muted">{user?.email || 'liam.gallagher@email.com'}</p>
          </div>
        </div>

        {/* Menu Items */}
        <div className="px-5 lg:px-0 mt-5 grid grid-cols-1 md:grid-cols-2 gap-2">
          {menuItems.map((item, index) => (
            <button key={item.label} id={`profile-menu-${item.label.toLowerCase().replace(/[^a-z]/g, '-')}`}
              onClick={() => navigate(item.path)}
              className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm card-hover text-left animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}>
              <div className="w-10 h-10 bg-primary/8 rounded-xl flex items-center justify-center shrink-0">
                <item.icon size={20} className="text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm">{item.label}</p>
                {item.subtitle && <p className="text-xs text-text-muted">{item.subtitle}</p>}
              </div>
              <ChevronRight size={18} className="text-text-muted" />
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="px-5 lg:px-0 mt-4 flex flex-col sm:flex-row gap-3">
          <button id="switch-to-instructor" onClick={() => { switchRole('instructor'); navigate('/instructor'); }}
            className="flex-1 py-3.5 border-2 border-primary text-primary font-semibold rounded-xl text-sm hover:bg-primary/5 transition-colors">
            Beralih ke Mode Pengajar
          </button>
          <button id="logout-btn" onClick={handleLogout}
            className="flex-1 py-3.5 border-2 border-error text-error font-semibold rounded-xl text-sm hover:bg-error/5 transition-colors">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profil;
