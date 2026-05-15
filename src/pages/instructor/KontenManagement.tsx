import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, FileText, BookOpen } from 'lucide-react';
import { courses, articles } from '../../data/mockData';

const KontenManagement: React.FC = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState<'kursus' | 'artikel'>('kursus');

  return (
    <div className="pb-20 lg:pb-8 page-enter">
      <div className="px-5 md:px-8 lg:px-6 pt-12 lg:pt-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="font-heading text-2xl md:text-3xl font-bold text-text-primary">Konten Saya</h1>
          <button onClick={() => navigate(tab === 'kursus' ? '/instructor/konten/kursus/buat' : '/instructor/konten/artikel/buat')}
            className="w-9 h-9 md:w-auto md:px-4 md:py-2 bg-accent rounded-full md:rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-accent/30">
            <Plus size={20} className="text-white" />
            <span className="hidden md:inline text-white text-sm font-semibold">Buat Baru</span>
          </button>
        </div>

        <div className="flex border-b border-border mb-5 max-w-md">
          <button onClick={() => setTab('kursus')}
            className={`flex-1 pb-3 text-sm font-medium border-b-2 transition-colors ${tab === 'kursus' ? 'text-primary border-primary' : 'text-text-muted border-transparent'}`}>Kursus</button>
          <button onClick={() => setTab('artikel')}
            className={`flex-1 pb-3 text-sm font-medium border-b-2 transition-colors ${tab === 'artikel' ? 'text-primary border-primary' : 'text-text-muted border-transparent'}`}>Artikel</button>
        </div>

        {tab === 'kursus' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {courses.slice(0, 3).map((course, i) => (
              <div key={course.id}
                className="bg-white rounded-xl p-4 shadow-sm flex gap-3 animate-fade-in card-hover cursor-pointer"
                style={{ animationDelay: `${i * 0.05}s` }}
                onClick={() => navigate(`/instructor/konten/kursus/edit/${course.id}`)}>
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0"><BookOpen size={20} className="text-primary" /></div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm text-text-primary leading-tight">{course.title}</h3>
                  <p className="text-xs text-text-muted mt-0.5">{course.enrolledCount} siswa • ⭐ {course.rating}</p>
                  <span className="inline-block mt-1 text-xs bg-success/10 text-success px-2 py-0.5 rounded-full font-medium">Aktif</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'artikel' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {articles.slice(0, 3).map((article, i) => (
              <div key={article.id}
                className="bg-white rounded-xl p-4 shadow-sm flex gap-3 animate-fade-in card-hover cursor-pointer"
                style={{ animationDelay: `${i * 0.05}s` }}>
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center shrink-0"><FileText size={20} className="text-accent" /></div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm text-text-primary leading-tight">{article.title}</h3>
                  <p className="text-xs text-text-muted mt-0.5">{article.publishedAt}</p>
                  <span className="inline-block mt-1 text-xs bg-success/10 text-success px-2 py-0.5 rounded-full font-medium">Dipublikasi</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default KontenManagement;
