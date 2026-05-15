import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import SearchBar from '../../components/shared/SearchBar';
import CategoryPills from '../../components/shared/CategoryPills';
import { articles, categories } from '../../data/mockData';

const ArtikelList: React.FC = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('Semua');

  const filtered = articles.filter((a) => {
    const matchSearch = a.title.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === 'Semua' || a.category === activeCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="pb-20 lg:pb-8 page-enter">
      <div className="px-5 md:px-8 lg:px-6 pt-12 lg:pt-8">
        <h1 className="font-heading text-2xl md:text-3xl font-bold text-text-primary mb-4">Artikel Edukatif</h1>
        <div className="max-w-xl">
          <SearchBar placeholder="Cari artikel..." value={search} onChange={setSearch} />
        </div>

        <div className="flex items-center gap-4 mt-4 mb-3">
          <button className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors">
            <SlidersHorizontal size={16} /> Filter
          </button>
          <button className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors">
            <ArrowUpDown size={16} /> Urutkan
          </button>
        </div>

        <CategoryPills categories={categories} activeCategory={activeCategory} onSelect={setActiveCategory} />
      </div>

      {/* Mobile: list view, Tablet+: grid view */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 px-5 md:px-8 lg:px-6 mt-4">
        {filtered.map((article, index) => (
          <div
            key={article.id}
            className="flex md:flex-col gap-3 bg-surface-card rounded-xl p-3 md:p-0 md:overflow-hidden shadow-sm card-hover cursor-pointer animate-fade-in"
            style={{ animationDelay: `${index * 0.05}s` }}
            onClick={() => navigate(`/student/artikel/${article.id}`)}
          >
            <img
              src={article.thumbnail}
              alt={article.title}
              className="w-24 h-24 md:w-full md:h-40 rounded-lg md:rounded-none md:rounded-t-xl object-cover shrink-0"
              loading="lazy"
            />
            <div className="flex-1 min-w-0 md:p-4">
              <h3 className="font-semibold text-sm md:text-base text-text-primary leading-tight line-clamp-2">
                {article.title}
              </h3>
              <p className="text-xs md:text-sm text-text-muted mt-1 line-clamp-2">{article.excerpt}</p>
              <div className="flex items-center gap-2 mt-2 text-xs text-text-muted">
                <span>{article.authorName}</span>
                <span>•</span>
                <span>{article.publishedAt}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ArtikelList;
