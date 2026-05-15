import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, TrendingUp, ShoppingCart } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import SearchBar from '../../components/shared/SearchBar';
import CourseCard from '../../components/shared/CourseCard';
import { courses, articles, enrolledCourses } from '../../data/mockData';

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  return (
    <div className="pb-20 lg:pb-8 page-enter">
      {/* Header with gradient */}
      <div className="bg-gradient-to-br from-primary to-primary-dark px-5 md:px-8 pt-12 lg:pt-8 pb-6 rounded-b-3xl lg:rounded-b-none lg:rounded-xl lg:mx-6 lg:mt-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="font-heading text-xl md:text-2xl font-bold text-white">
              Hai, {user?.name?.split(' ')[0] || 'Liam'}! 👋
            </h1>
            <p className="text-white/70 text-sm md:text-base mt-0.5">
              Apa yang ingin kamu pelajari hari ini?
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative lg:hidden" onClick={() => navigate('/student/keranjang')}>
              <ShoppingCart size={24} className="text-white" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent rounded-full text-[10px] text-white font-bold flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
            <button
              id="notification-btn"
              className="relative lg:hidden"
              onClick={() => navigate('/student/notifikasi')}
            >
              <Bell size={24} className="text-white" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent rounded-full text-[10px] text-white font-bold flex items-center justify-center">
                2
              </span>
            </button>
            <img
              src={user?.photoUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'}
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover border-2 border-white/30 lg:hidden"
            />
          </div>
        </div>
        <div className="max-w-xl">
          <SearchBar dark placeholder="Cari kursus atau artikel..." />
        </div>
      </div>

      {/* Main Content - responsive grid on desktop */}
      <div className="lg:grid lg:grid-cols-3 lg:gap-6 lg:px-6 lg:mt-6">
        {/* Left Column: Continue Learning + Articles */}
        <div className="lg:col-span-2">
          {/* Continue Learning */}
          <section className="px-5 lg:px-0 mt-6 lg:mt-0">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-heading text-lg md:text-xl font-bold text-text-primary">Lanjutkan Belajar</h2>
              <button
                className="text-sm font-medium text-accent"
                onClick={() => navigate('/student/kursus-saya')}
              >
                Lihat Semua
              </button>
            </div>

            {/* On desktop, show multiple enrolled courses in a row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {enrolledCourses.slice(0, 2).map((course, index) => (
                <div
                  key={course.id}
                  className="bg-surface-card rounded-xl p-4 shadow-sm border border-border/50 card-hover cursor-pointer animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={() => navigate(`/student/materi/${course.id}`)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-heading font-semibold text-text-primary text-sm">
                        {course.title}
                      </h3>
                      <p className="text-xs text-text-secondary mt-1">{course.instructorName}</p>
                    </div>
                    <TrendingUp size={20} className="text-primary ml-3" />
                  </div>
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-text-secondary">Progress</span>
                      <span className="font-semibold text-primary">{course.progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-surface-input rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full progress-bar"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-text-muted mt-1.5">
                      {course.completedModules} dari {course.totalModules} modul selesai
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Latest Articles */}
          <section className="px-5 lg:px-0 mt-8">
            <h2 className="font-heading text-lg md:text-xl font-bold text-text-primary mb-3">Artikel Terbaru</h2>
            <div className="flex md:grid md:grid-cols-3 gap-3 overflow-x-auto md:overflow-visible scrollbar-hide -mx-1 px-1 md:mx-0 md:px-0">
              {articles.slice(0, 3).map((article, index) => (
                <div
                  key={article.id}
                  className="min-w-[200px] md:min-w-0 bg-surface-card rounded-xl overflow-hidden shadow-sm card-hover cursor-pointer animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={() => navigate(`/student/artikel/${article.id}`)}
                >
                  <img
                    src={article.thumbnail}
                    alt={article.title}
                    className="w-full h-28 md:h-36 object-cover"
                    loading="lazy"
                  />
                  <div className="p-3">
                    <h3 className="text-sm font-semibold text-text-primary leading-tight line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="hidden md:block text-xs text-text-muted mt-1 line-clamp-2">{article.excerpt}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column (sidebar on desktop): Popular Courses */}
        <div className="lg:col-span-1">
          <section className="px-5 lg:px-0 mt-8 lg:mt-0 pb-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-heading text-lg md:text-xl font-bold text-text-primary">Kursus Populer</h2>
              <button
                className="text-sm font-medium text-accent"
                onClick={() => navigate('/student/katalog')}
              >
                Lihat Semua
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-1 gap-3">
              {courses.slice(0, 4).map((course, index) => (
                <div key={course.id} style={{ animationDelay: `${index * 0.1}s` }}>
                  <CourseCard course={course} compact />
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
