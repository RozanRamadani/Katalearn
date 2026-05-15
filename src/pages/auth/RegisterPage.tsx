import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'student' | 'instructor'>('student');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setLoading(true);
    await register(name, email, password, role);
    setLoading(false);
    navigate(role === 'instructor' ? '/instructor' : '/student');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-surface to-white flex items-center justify-center px-5 py-12 page-enter">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 md:w-20 md:h-20 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
            <BookOpen size={32} className="text-primary md:w-10 md:h-10" />
          </div>
          <h1 className="font-heading text-2xl md:text-3xl font-bold text-text-primary">Buat Akun</h1>
          <p className="text-text-secondary text-sm md:text-base mt-1">Bergabung dengan KataLearn</p>
        </div>

        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-border/50">
          {/* Role toggle */}
          <div className="flex bg-surface-input rounded-xl p-1 mb-6">
            <button onClick={() => setRole('student')}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all ${role === 'student' ? 'bg-white text-primary shadow-sm' : 'text-text-muted'}`}>
              Siswa
            </button>
            <button onClick={() => setRole('instructor')}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all ${role === 'instructor' ? 'bg-white text-primary shadow-sm' : 'text-text-muted'}`}>
              Pengajar
            </button>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-semibold text-text-primary mb-2">Nama Lengkap</label>
            <input id="register-name" type="text" placeholder="Masukkan nama lengkap"
              value={name} onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3.5 bg-surface-input rounded-xl text-sm outline-none border-b-2 border-transparent focus:border-primary transition-colors" />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-semibold text-text-primary mb-2">Email</label>
            <input id="register-email" type="email" placeholder="Masukkan email"
              value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3.5 bg-surface-input rounded-xl text-sm outline-none border-b-2 border-transparent focus:border-primary transition-colors" />
          </div>
          <div className="mb-6">
            <label className="block text-sm font-semibold text-text-primary mb-2">Password</label>
            <input id="register-password" type="password" placeholder="Buat password"
              value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3.5 bg-surface-input rounded-xl text-sm outline-none border-b-2 border-transparent focus:border-primary transition-colors" />
          </div>

          <button id="register-submit" onClick={handleRegister} disabled={loading}
            className="w-full py-4 bg-accent text-white font-semibold rounded-xl shadow-lg shadow-accent/30 hover:bg-accent-dark active:scale-[0.98] transition-all disabled:opacity-60">
            {loading ? 'Memproses...' : 'Daftar'}
          </button>
          <p className="text-center text-sm text-text-secondary mt-4">
            Sudah punya akun? <button onClick={() => navigate('/login')} className="text-accent font-semibold hover:underline">Login</button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
