import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Bookmark, Type } from 'lucide-react';
import { articles } from '../../data/mockData';

const DetailArtikel: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);
  const [fontSize, setFontSize] = useState(16);

  const article = articles.find((a) => a.id === id);
  if (!article) return <div className="p-5">Artikel tidak ditemukan</div>;

  const renderContent = (content: string) => {
    return content.split('\n\n').map((paragraph, i) => {
      if (paragraph.startsWith('## ')) {
        return <h2 key={i} className="font-heading text-xl md:text-2xl font-bold text-text-primary mt-8 mb-4">{paragraph.replace('## ', '')}</h2>;
      }
      return <p key={i} className="text-text-secondary leading-relaxed mb-4" style={{ fontSize }}>{paragraph}</p>;
    });
  };

  return (
    <div className="min-h-screen bg-white page-enter">
      <div className="flex items-center justify-between px-4 md:px-8 py-3 sticky top-0 bg-white z-10 border-b border-border/30 max-w-4xl mx-auto">
        <button onClick={() => navigate(-1)} className="p-1"><ArrowLeft size={22} className="text-text-primary" /></button>
        <h1 className="font-heading font-semibold text-base">Artikel</h1>
        <button onClick={() => setSaved(!saved)} className="p-1">
          <Bookmark size={22} className={saved ? 'text-primary fill-primary' : 'text-text-primary'} />
        </button>
      </div>

      <div className="max-w-4xl mx-auto px-5 md:px-8 lg:px-12 pt-5 pb-24 lg:pb-8">
        <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full mb-3">{article.category}</span>
        <h1 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-text-primary leading-tight">{article.title}</h1>

        <div className="flex items-center gap-3 mt-4">
          <img src={article.authorPhoto} alt={article.authorName} className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover" />
          <div>
            <p className="text-sm md:text-base font-medium text-text-primary">{article.authorName}</p>
            <p className="text-xs md:text-sm text-text-muted">{article.publishedAt} • {article.readTime}</p>
          </div>
        </div>

        <img src={article.thumbnail} alt={article.title} className="w-full h-48 md:h-64 lg:h-80 object-cover rounded-xl mt-5" />

        <div className="mt-6 lg:mt-8">{renderContent(article.content)}</div>

        {/* Font controls - mobile only */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-border py-3 px-8 flex items-center justify-center gap-8 z-40">
          <button onClick={() => setFontSize(Math.max(12, fontSize - 1))} className="flex flex-col items-center text-text-secondary">
            <Type size={16} /><span className="text-[10px] mt-0.5">A-</span>
          </button>
          <button onClick={() => setFontSize(Math.min(24, fontSize + 1))} className="flex flex-col items-center text-text-secondary">
            <Type size={20} /><span className="text-[10px] mt-0.5">A+</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetailArtikel;
