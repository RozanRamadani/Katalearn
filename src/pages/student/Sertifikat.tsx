import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, BookOpen, ChevronRight } from 'lucide-react';
import { useCourseProgress } from '../../contexts/CourseProgressContext';
import { courses } from '../../data/mockData';

const Sertifikat: React.FC = () => {
  const navigate = useNavigate();
  const { progressData } = useCourseProgress();

  // Combine actual completed courses with some mock completions for demonstration
  const unlockedCourses = useMemo(() => {
    const completedIds = new Set<string>();
    
    // Add from progress context
    Object.entries(progressData).forEach(([courseId, data]) => {
      if (data.progress >= 100) {
        completedIds.add(courseId);
      }
    });

    // Mock additions so the hub is never empty for this demo
    completedIds.add('c1'); // Web Development Fundamentals (Teknologi)
    completedIds.add('c4'); // UI/UX Design Principles (Desain)

    return Array.from(completedIds)
      .map(id => courses.find(c => c.id === id))
      .filter(Boolean) as typeof courses;
  }, [progressData]);

  return (
    <div className="min-h-screen bg-surface pb-24 lg:pb-8 page-enter">
      {/* Header */}
      <div className="bg-primary pt-12 pb-20 px-5 md:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="max-w-5xl mx-auto relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-heading font-bold text-white mb-2">Koleksi Sertifikat</h1>
            <p className="text-primary-light">Kelola dan pamerkan pencapaian belajar Anda</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 flex items-center gap-4 shadow-lg shrink-0">
            <div className="w-12 h-12 bg-accent/20 text-accent rounded-xl flex items-center justify-center">
              <Award size={24} />
            </div>
            <div>
              <p className="text-white/80 text-xs font-semibold uppercase tracking-wider mb-1">Total Diraih</p>
              <p className="text-2xl font-bold text-white leading-none">{unlockedCourses.length} <span className="text-sm font-normal text-white/60">Sertifikat</span></p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-5 md:px-8 -mt-10 relative z-20">
        {unlockedCourses.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 md:p-16 text-center shadow-xl border border-border/50 animate-fade-in">
            <div className="w-24 h-24 bg-surface-input rounded-full flex items-center justify-center mx-auto mb-6">
              <Award size={40} className="text-text-muted" />
            </div>
            <h2 className="text-xl md:text-2xl font-bold font-heading text-text-primary mb-3">Belum Ada Sertifikat</h2>
            <p className="text-text-secondary max-w-md mx-auto mb-8">
              Selesaikan kursus hingga 100% untuk mendapatkan sertifikat kelulusan yang dapat Anda bagikan.
            </p>
            <button 
              onClick={() => navigate('/student/katalog')}
              className="px-8 py-3.5 bg-primary text-white font-bold rounded-xl hover:bg-primary-dark transition-all shadow-md flex items-center gap-2 mx-auto"
            >
              <BookOpen size={20} /> Mulai Belajar Sekarang
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {unlockedCourses.map((course, i) => (
              <div 
                key={course.id}
                onClick={() => navigate(`/student/sertifikat/${course.id}`)}
                className="group bg-white rounded-3xl p-5 shadow-sm hover:shadow-xl hover:scale-[1.02] border border-border/50 transition-all duration-300 cursor-pointer animate-fade-in flex flex-col"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {/* Certificate Preview Card */}
                <div className={`relative aspect-[1.4] rounded-2xl overflow-hidden mb-5 border border-border/50 p-6 flex flex-col items-center justify-center text-center ${
                  course.category === 'Teknologi' 
                    ? 'bg-gradient-to-br from-slate-900 to-indigo-950' 
                    : 'bg-gradient-to-br from-orange-50 to-orange-100/50'
                }`}>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 shadow-lg ${
                    course.category === 'Teknologi' ? 'bg-indigo-500/20 text-indigo-400' : 'bg-white text-accent'
                  }`}>
                    <Award size={24} />
                  </div>
                  <p className={`text-[10px] font-bold uppercase tracking-widest mb-2 ${
                    course.category === 'Teknologi' ? 'text-indigo-400/80' : 'text-accent/80'
                  }`}>
                    Certificate of Completion
                  </p>
                  <h3 className={`font-heading font-bold text-sm md:text-base line-clamp-2 px-4 ${
                    course.category === 'Teknologi' ? 'text-white' : 'text-slate-800'
                  }`}>
                    {course.title}
                  </h3>
                  
                  {/* Decorative corner accents */}
                  <div className={`absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 m-4 opacity-50 ${course.category === 'Teknologi' ? 'border-indigo-500' : 'border-accent'}`} />
                  <div className={`absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 m-4 opacity-50 ${course.category === 'Teknologi' ? 'border-indigo-500' : 'border-accent'}`} />
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col px-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-md">
                      {course.category}
                    </span>
                    <span className="text-xs font-semibold text-text-muted">
                      15 Nov 2025
                    </span>
                  </div>
                  <h4 className="font-bold text-text-primary mb-1 line-clamp-1">{course.title}</h4>
                  <p className="text-sm text-text-secondary mb-4 line-clamp-1">Instruktur: {course.instructorName}</p>
                  
                  <div className="mt-auto pt-4 border-t border-border/50 flex items-center justify-between text-accent font-semibold group-hover:text-primary transition-colors">
                    <span className="text-sm">Lihat Detail Sertifikat</span>
                    <ChevronRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Sertifikat;
