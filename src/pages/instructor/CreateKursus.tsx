import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ImagePlus } from 'lucide-react';
import { categories } from '../../data/mockData';

const CreateKursus: React.FC = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');

  return (
    <div className="min-h-screen bg-surface pb-24 lg:pb-8 page-enter">
      <div className="flex items-center justify-between px-4 md:px-8 py-3 bg-white border-b border-border/30 max-w-3xl mx-auto">
        <button onClick={() => navigate(-1)} className="p-1"><ArrowLeft size={22} /></button>
        <h1 className="font-heading font-semibold text-base">Buat Kursus Baru</h1>
        <div className="w-8" />
      </div>
      <div className="max-w-3xl mx-auto px-5 md:px-8 pt-5">
        <div className="bg-white rounded-xl p-5 md:p-8 shadow-sm">
          <div className="mb-5">
            <label className="block text-sm font-semibold mb-2">Judul Kursus</label>
            <input type="text" placeholder="Masukkan judul kursus..." value={title} onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 bg-surface-input rounded-lg text-sm outline-none border-b-2 border-transparent focus:border-primary transition-colors" maxLength={100} />
            <p className="text-xs text-text-muted mt-1">Maksimal 100 karakter</p>
          </div>
          <div className="mb-5">
            <label className="block text-sm font-semibold mb-2">Thumbnail</label>
            <div className="border-2 border-dashed border-border rounded-xl p-8 md:p-12 flex flex-col items-center cursor-pointer hover:border-primary/40 transition-colors">
              <ImagePlus size={40} className="text-text-muted mb-2 md:w-12 md:h-12" />
              <p className="text-sm text-text-secondary">Klik atau drag gambar ke sini</p>
              <p className="text-xs text-text-muted mt-1">PNG, JPG, WEBP (max 5MB)</p>
            </div>
          </div>
          <div className="md:grid md:grid-cols-2 md:gap-5">
            <div className="mb-5">
              <label className="block text-sm font-semibold mb-2">Kategori</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 bg-surface-input rounded-lg text-sm outline-none">
                <option value="">Pilih kategori...</option>
                {categories.filter(c => c !== 'Semua').map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            <div className="mb-5">
              <label className="block text-sm font-semibold mb-2">Level</label>
              <select className="w-full px-4 py-3 bg-surface-input rounded-lg text-sm outline-none">
                <option value="">Pilih level...</option>
                <option>Pemula</option><option>Menengah</option><option>Lanjutan</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Isi Deskripsi</label>
            <textarea placeholder="Tulis deskripsi Anda di sini..." value={description} onChange={(e) => setDescription(e.target.value)}
              rows={8} className="w-full px-4 py-3 bg-surface-input rounded-lg text-sm outline-none resize-none" />
          </div>
        </div>
      </div>
      {/* Fixed button - mobile */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-border p-4 z-40">
        <button onClick={() => navigate(-1)} className="w-full py-4 bg-primary text-white font-semibold rounded-xl active:scale-[0.98] transition-all">Lanjut ke Editor Kurikulum</button>
      </div>
      {/* Inline button - desktop */}
      <div className="hidden lg:block max-w-3xl mx-auto px-5 md:px-8 mt-5">
        <button onClick={() => navigate(-1)} className="w-full py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark active:scale-[0.98] transition-all">Lanjut ke Editor Kurikulum</button>
      </div>
    </div>
  );
};

export default CreateKursus;
