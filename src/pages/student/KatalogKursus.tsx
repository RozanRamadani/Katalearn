import React, { useState } from 'react';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import SearchBar from '../../components/shared/SearchBar';
import CategoryPills from '../../components/shared/CategoryPills';
import CourseCard from '../../components/shared/CourseCard';
import { courses, categories } from '../../data/mockData';

const KatalogKursus: React.FC = () => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('Semua');

  const filteredCourses = courses.filter((c) => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory = activeCategory === 'Semua' || c.category === activeCategory;
    return matchSearch && matchCategory;
  });

  return (
    <div className="pb-20 lg:pb-8 page-enter">
      <div className="px-5 md:px-8 lg:px-6 pt-12 lg:pt-8">
        <h1 className="font-heading text-2xl md:text-3xl font-bold text-text-primary mb-4">Katalog Kursus</h1>
        <div className="max-w-xl">
          <SearchBar placeholder="Cari kursus..." value={search} onChange={setSearch} />
        </div>

        <div className="flex items-center gap-4 mt-4 mb-3">
          <button className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors">
            <SlidersHorizontal size={16} />
            Filter
          </button>
          <button className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors">
            <ArrowUpDown size={16} />
            Urutkan
          </button>
        </div>

        <CategoryPills
          categories={categories}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4 px-5 md:px-8 lg:px-6 mt-4 pb-4">
        {filteredCourses.map((course, index) => (
          <div key={course.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.05}s` }}>
            <CourseCard course={course} />
          </div>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 px-5">
          <p className="text-text-muted text-sm">Tidak ada kursus ditemukan</p>
        </div>
      )}
    </div>
  );
};

export default KatalogKursus;
