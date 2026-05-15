import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Clock, Play, CheckCircle, ShoppingCart } from 'lucide-react';
import { courses } from '../../data/mockData';
import { useCart } from '../../contexts/CartContext';
import { formatCurrency } from '../../utils/format';

const DetailKursus: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [activeTab, setActiveTab] = useState('Tentang');
  const [expandedChapter, setExpandedChapter] = useState<string | null>(null);

  const course = courses.find((c) => c.id === id);
  if (!course) return <div className="p-5">Kursus tidak ditemukan</div>;

  const tabs = ['Tentang', 'Kurikulum', 'Ulasan', 'Q&A'];

  const handleAddToCart = () => {
    addToCart(course);
    navigate('/student/keranjang');
  };

  return (
    <div className="pb-24 lg:pb-8 page-enter bg-white min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between px-4 md:px-8 py-3 sticky top-0 bg-white z-10 border-b border-border/30 max-w-6xl mx-auto">
        <button onClick={() => navigate(-1)} className="p-1">
          <ArrowLeft size={22} className="text-text-primary" />
        </button>
        <h1 className="font-heading font-semibold text-base">Detail Kursus</h1>
        <div className="w-8" />
      </div>

      <div className="max-w-6xl mx-auto lg:grid lg:grid-cols-3 lg:gap-8 lg:px-8 lg:py-6">
        {/* Left: Video + Tabs */}
        <div className="lg:col-span-2">
          {/* Video Preview */}
          <div className="relative w-full h-52 md:h-72 lg:h-80 bg-gray-900 lg:rounded-xl lg:overflow-hidden">
            <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover opacity-80" />
            <button className="absolute inset-0 flex items-center justify-center">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-white/90 rounded-full flex items-center justify-center shadow-xl">
                <Play size={24} className="text-primary ml-1" />
              </div>
            </button>
          </div>

          {/* Course Info (mobile only, on desktop this is in the sidebar) */}
          <div className="px-5 lg:hidden pt-5">
            <h2 className="font-heading text-xl font-bold text-text-primary leading-tight">{course.title}</h2>
            <div className="flex items-center gap-2 mt-3">
              <img src={course.instructorPhoto} alt={course.instructorName} className="w-8 h-8 rounded-full object-cover" />
              <span className="text-sm text-text-secondary">{course.instructorName}</span>
            </div>
            <div className="flex items-center gap-4 mt-3 text-sm">
              <div className="flex items-center gap-1">
                <Star size={16} className="text-warning fill-warning" />
                <span className="font-medium">{course.rating}</span>
                <span className="text-text-muted">({course.reviewCount.toLocaleString()})</span>
              </div>
              <div className="flex items-center gap-1 text-text-secondary">
                <Clock size={14} />
                <span>{course.duration}</span>
              </div>
              <span className="text-text-secondary">{course.level}</span>
            </div>
            <div className="flex items-center gap-3 mt-4">
              <span className="text-xl font-bold text-accent">{formatCurrency(course.price)}</span>
              {course.originalPrice && (
                <>
                  <span className="text-sm text-text-muted line-through">{formatCurrency(course.originalPrice)}</span>
                  <span className="text-xs bg-accent/10 text-accent font-semibold px-2 py-0.5 rounded-full">{course.discount}% OFF</span>
                </>
              )}
            </div>
            <button
              id="add-to-cart-btn-mobile"
              onClick={handleAddToCart}
              className="w-full flex items-center justify-center gap-2 py-3.5 mt-4 bg-accent text-white font-semibold rounded-xl shadow-lg shadow-accent/30 active:scale-[0.98] transition-all"
            >
              <ShoppingCart size={18} />
              Tambah ke Keranjang
            </button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-border mt-4 lg:mt-6 px-5 lg:px-0">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab ? 'text-primary border-primary' : 'text-text-muted border-transparent'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="py-5 px-5 lg:px-0">
            {activeTab === 'Tentang' && (
              <div className="animate-fade-in">
                <div className="bg-surface rounded-xl p-4 md:p-6">
                  <h3 className="font-heading font-bold text-base md:text-lg mb-3">Tentang Kursus</h3>
                  <p className="text-sm md:text-base text-text-secondary leading-relaxed">{course.description}</p>
                  <h4 className="font-heading font-bold text-base md:text-lg mt-5 mb-3">Yang Akan Anda Pelajari:</h4>
                  <div className="flex flex-col gap-3">
                    {course.learningPoints.map((point, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle size={18} className="text-success mt-0.5 shrink-0" />
                        <span className="text-sm md:text-base text-text-secondary">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'Kurikulum' && (
              <div className="animate-fade-in flex flex-col gap-3">
                {course.curriculum.map((chapter) => (
                  <div key={chapter.id} className="border border-border rounded-xl overflow-hidden">
                    <button
                      onClick={() => setExpandedChapter(expandedChapter === chapter.id ? null : chapter.id)}
                      className="w-full flex items-center justify-between p-4 text-left hover:bg-surface/50 transition-colors"
                    >
                      <span className="font-medium text-sm">{chapter.title} ({chapter.modules.length} materi)</span>
                      <svg className={`w-5 h-5 transition-transform ${expandedChapter === chapter.id ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {expandedChapter === chapter.id && (
                      <div className="border-t border-border">
                        {chapter.modules.map((mod) => (
                          <div key={mod.id} className="flex items-center gap-3 px-4 py-3 border-b border-border/50 last:border-0 hover:bg-surface/30 transition-colors">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                              {mod.type === 'quiz' ? <span className="text-primary text-xs">?</span> : <Play size={14} className="text-primary ml-0.5" />}
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium">{mod.title}</p>
                              <p className="text-xs text-text-muted">{mod.type === 'quiz' ? `${mod.questionCount} soal` : mod.duration}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'Ulasan' && (
              <div className="animate-fade-in text-center py-10">
                <p className="text-text-muted text-sm">Belum ada ulasan untuk kursus ini</p>
              </div>
            )}

            {activeTab === 'Q&A' && (
              <div className="animate-fade-in text-center py-10">
                <p className="text-text-muted text-sm">Belum ada diskusi untuk kursus ini</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar: Course Info (desktop only) */}
        <div className="hidden lg:block lg:col-span-1">
          <div className="sticky top-16 bg-white rounded-xl border border-border p-6 shadow-sm">
            <h2 className="font-heading text-xl font-bold text-text-primary leading-tight">{course.title}</h2>
            <div className="flex items-center gap-2 mt-3">
              <img src={course.instructorPhoto} alt={course.instructorName} className="w-8 h-8 rounded-full object-cover" />
              <span className="text-sm text-text-secondary">{course.instructorName}</span>
            </div>
            <div className="flex items-center gap-4 mt-3 text-sm flex-wrap">
              <div className="flex items-center gap-1">
                <Star size={16} className="text-warning fill-warning" />
                <span className="font-medium">{course.rating}</span>
                <span className="text-text-muted">({course.reviewCount.toLocaleString()})</span>
              </div>
              <div className="flex items-center gap-1 text-text-secondary">
                <Clock size={14} />
                <span>{course.duration}</span>
              </div>
              <span className="text-text-secondary">{course.level}</span>
            </div>

            <div className="border-t border-border mt-5 pt-5">
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold text-accent">{formatCurrency(course.price)}</span>
              </div>
              {course.originalPrice && (
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm text-text-muted line-through">{formatCurrency(course.originalPrice)}</span>
                  <span className="text-xs bg-accent/10 text-accent font-semibold px-2 py-0.5 rounded-full">{course.discount}% OFF</span>
                </div>
              )}
            </div>

            <button
              id="add-to-cart-btn"
              onClick={handleAddToCart}
              className="w-full flex items-center justify-center gap-2 py-3.5 mt-5 bg-accent text-white font-semibold rounded-xl shadow-lg shadow-accent/30 hover:bg-accent-dark active:scale-[0.98] transition-all"
            >
              <ShoppingCart size={18} />
              Tambah ke Keranjang
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailKursus;
