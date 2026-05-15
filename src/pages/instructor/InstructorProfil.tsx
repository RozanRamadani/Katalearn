import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, DollarSign, Settings, ChevronRight } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const InstructorProfil: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout, switchRole } = useAuth();
  const menus = [
    { icon: BookOpen, label: 'Konten Saya', path: '/instructor/konten' },
    { icon: DollarSign, label: 'Pendapatan', path: '/instructor/pendapatan' },
    { icon: Settings, label: 'Pengaturan', path: '/student/pengaturan' },
  ];

  return (
    <div className="pb-20 lg:pb-8 page-enter">
      <div className="bg-gradient-to-br from-primary to-primary-dark px-5 md:px-8 pt-12 lg:pt-8 pb-16 lg:pb-20 rounded-b-3xl lg:rounded-b-none lg:rounded-xl lg:mx-6 lg:mt-6">
        <h1 className="font-heading text-lg md:text-xl font-bold text-white">Profil Saya</h1>
      </div>

      <div className="max-w-3xl mx-auto lg:px-6">
        <div className="mx-5 lg:mx-0 -mt-10 bg-white rounded-xl p-5 shadow-md flex items-center gap-4 animate-fade-in">
          <img src={user?.photoUrl || ''} alt="Profile" className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border-2 border-border" />
          <div>
            <h2 className="font-heading font-bold text-base md:text-lg">{user?.name || 'Kurt Cobain'}</h2>
            <p className="text-sm text-text-muted">{user?.email || 'kurt@email.com'}</p>
            <span className="inline-block mt-1 text-xs bg-success/10 text-success px-2 py-0.5 rounded-full font-medium">Instruktur Verified</span>
          </div>
        </div>

        <div className="px-5 lg:px-0 mt-5 grid grid-cols-1 md:grid-cols-3 gap-2">
          {menus.map((m) => (
            <button key={m.label} onClick={() => navigate(m.path)}
              className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm card-hover text-left">
              <div className="w-10 h-10 bg-primary/8 rounded-xl flex items-center justify-center"><m.icon size={20} className="text-primary" /></div>
              <span className="flex-1 font-semibold text-sm">{m.label}</span>
              <ChevronRight size={18} className="text-text-muted" />
            </button>
          ))}
        </div>

        <div className="px-5 lg:px-0 mt-4 flex flex-col sm:flex-row gap-3">
          <button onClick={() => { switchRole('student'); navigate('/student'); }}
            className="flex-1 py-3.5 border-2 border-primary text-primary font-semibold rounded-xl text-sm hover:bg-primary/5 transition-colors">
            Beralih ke Mode Siswa
          </button>
          <button onClick={() => { logout(); navigate('/login'); }}
            className="flex-1 py-3.5 border-2 border-error text-error font-semibold rounded-xl text-sm hover:bg-error/5 transition-colors">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default InstructorProfil;
