import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    await login(email, password);
    setLoading(false);
    navigate('/student');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-surface to-white flex items-center justify-center px-5 py-12 page-enter">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 md:w-20 md:h-20 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
            <BookOpen size={32} className="text-primary md:w-10 md:h-10" />
          </div>
          <h1 className="font-heading text-2xl md:text-3xl font-bold text-text-primary">Selamat Datang</h1>
          <p className="text-text-secondary text-sm md:text-base mt-1">Masuk ke akun Katalearn Anda</p>
        </div>

        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-md border border-border/50 flex flex-col gap-4">
          <div>
            <label className="block text-sm font-semibold text-text-primary mb-2">Email</label>
            <input id="login-email" type="email" placeholder="Masukkan email Anda"
              value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-surface-input rounded-xl text-sm outline-none border-2 border-transparent focus:border-primary transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-text-primary mb-2">Password</label>
            <input id="login-password" type="password" placeholder="Masukkan password"
              value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-surface-input rounded-xl text-sm outline-none border-2 border-transparent focus:border-primary transition-colors" />
            <div className="flex justify-end mt-2">
              <button className="text-sm font-medium text-accent hover:underline">Lupa Password?</button>
            </div>
          </div>
          
          <button id="login-submit" onClick={handleLogin} disabled={loading}
            className="w-full mt-2 py-3.5 bg-accent text-white font-semibold rounded-xl shadow-md hover:bg-accent-dark active:scale-[0.98] transition-all disabled:opacity-60">
            {loading ? 'Memproses...' : 'Login'}
          </button>
          <p className="text-center text-sm text-text-secondary mt-2">
            Belum punya akun? <button onClick={() => navigate('/register')} className="text-accent font-semibold hover:underline">Daftar Sekarang</button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
