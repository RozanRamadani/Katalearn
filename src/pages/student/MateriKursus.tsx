import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, HelpCircle, ChevronDown, ChevronUp, CheckCircle, ArrowRight } from 'lucide-react';
import { courses } from '../../data/mockData';

const MateriKursus: React.FC = () => {
  const { courseId, moduleId } = useParams();
  const navigate = useNavigate();
  const [expandedChapter, setExpandedChapter] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('Materi');

  const course = courses.find((c) => c.id === courseId);
  if (!course) return <div className="p-5">Kursus tidak ditemukan</div>;

  // Flatten curriculum into sorted module list
  const flatModules = course.curriculum.flatMap((ch) => 
    ch.modules.map((m) => ({ ...m, chapterId: ch.id, chapterTitle: ch.title }))
  );

  // Determine current active module
  let currentModuleIdx = flatModules.findIndex(m => m.id === moduleId);
  
  // If not found, default to first incomplete, or first module
  if (currentModuleIdx === -1) {
    currentModuleIdx = flatModules.findIndex(m => !m.completed);
    if (currentModuleIdx === -1) currentModuleIdx = 0;
  }
  
  const currentModule = flatModules[currentModuleIdx];
  const nextModule = flatModules[currentModuleIdx + 1];
  const prevModule = flatModules[currentModuleIdx - 1];

  useEffect(() => {
    if (currentModule && currentModule.chapterId !== expandedChapter) {
      setExpandedChapter(currentModule.chapterId);
    }
  }, [currentModule, expandedChapter]);

  const handleModuleClick = (targetMod: typeof flatModules[0]) => {
    if (targetMod.type === 'quiz') {
      navigate(`/student/quiz/${course.id}/${targetMod.id}`);
    } else {
      navigate(`/student/materi/${course.id}/${targetMod.id}`);
    }
  };

  const handleNext = () => {
    if (nextModule) {
      handleModuleClick(nextModule);
    }
  };

  const handlePrev = () => {
    if (prevModule) {
      handleModuleClick(prevModule);
    }
  };

  const tabs = ['Materi', 'Q&A', 'Catatan'];

  return (
    <div className="min-h-screen bg-surface pb-20 lg:pb-8 page-enter">
      <div className="flex items-center justify-between px-4 md:px-8 py-3 bg-white border-b border-border/30 max-w-5xl mx-auto">
        <button onClick={() => navigate('/student/kursus-saya')} className="p-1 text-text-secondary hover:text-primary"><ArrowLeft size={22} /></button>
        <div className="text-center">
          <h1 className="font-heading font-semibold text-base truncate max-w-[200px] md:max-w-md">{course.title}</h1>
          <p className="text-xs text-text-muted">{currentModule?.chapterTitle}</p>
        </div>
        <div className="w-8" />
      </div>

      <div className="max-w-5xl mx-auto lg:grid lg:grid-cols-3 lg:gap-6 lg:px-8 lg:py-6">
        {/* Video / Player Area */}
        <div className="lg:col-span-2">
          {currentModule?.type === 'video' ? (
            <div className="w-full h-52 md:h-64 lg:h-80 bg-gray-900 lg:rounded-xl overflow-hidden relative flex flex-col items-center justify-center">
              {currentModule.videoUrl ? (
                <video src={currentModule.videoUrl} controls className="w-full h-full object-cover bg-black" poster={course.thumbnail} />
              ) : (
                <>
                {/* Fallback if no video url but type is video */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                  <button className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm hover:bg-primary/80 transition-colors group">
                    <Play size={32} className="text-white ml-2 group-hover:scale-110 transition-transform" />
                  </button>
                </div>
                <img src={course.thumbnail} alt={currentModule.title} className="w-full h-full object-cover opacity-60" />
                </>
              )}
            </div>
          ) : currentModule?.type === 'text' || currentModule?.type === 'pdf' ? (
             <div className="w-full min-h-52 md:min-h-64 lg:min-h-80 bg-surface-card border border-border lg:rounded-xl p-6 md:p-8 flex flex-col">
               {currentModule.content ? (
                 <div className="prose prose-sm md:prose-base prose-primary max-w-none" dangerouslySetInnerHTML={{ __html: currentModule.content }} />
               ) : (
                 <div className="flex-1 flex flex-col items-center justify-center text-text-muted">
                    <p>Materi sedang disiapkan.</p>
                 </div>
               )}
             </div>
          ) : (
            <div className="w-full h-52 md:h-64 lg:h-80 bg-surface-card border border-border lg:rounded-xl overflow-hidden flex flex-col items-center justify-center p-6 text-center">
               <HelpCircle size={48} className="text-primary mb-4" />
               <h3 className="font-heading text-xl font-bold">{currentModule?.title}</h3>
               <p className="text-text-secondary mt-2">Ini adalah kuis. Silakan kerjakan untuk melanjutkan.</p>
               <button onClick={() => navigate(`/student/quiz/${course.id}/${currentModule?.id}`)} className="mt-4 px-6 py-2.5 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors">Buka Quiz</button>
            </div>
          )}

          <div className="px-5 lg:px-0 pt-4 flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div>
              <h2 className="font-heading text-lg md:text-xl font-bold text-text-primary">{currentModule?.title}</h2>
              <p className="text-sm text-text-muted mt-1">{currentModule?.duration || `${currentModule?.questionCount} soal`}</p>
            </div>
          </div>
          
          <div className="px-5 lg:px-0 mt-6 flex items-center justify-between">
            <button onClick={handlePrev} disabled={!prevModule} className="px-4 py-2 border border-border text-sm font-medium rounded-lg disabled:opacity-50 flex items-center gap-2 hover:bg-surface-input transition-colors">
              <ArrowLeft size={16} /> Sebelumnya
            </button>
            <button onClick={handleNext} disabled={!nextModule} className="px-6 py-2 bg-primary text-white text-sm font-medium rounded-lg flex items-center gap-2 hover:bg-primary-dark transition-colors">
               Lanjutkan Belajar <ArrowRight size={16} />
            </button>
          </div>

          {/* ... existing code ... */}
          {/* Tabs - shown below video on mobile and tablet */}
          <div className="lg:hidden flex border-b border-border mt-6 px-5">
            {tabs.map((t) => (
              <button key={t} onClick={() => setActiveTab(t)}
                className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === t ? 'text-primary border-primary' : 'text-text-muted border-transparent'}`}>
                {t}
              </button>
            ))}
          </div>

          {/* Tab content for mobile */}
          <div className="lg:hidden px-5 mt-4">
            {activeTab === 'Materi' && (
              <div className="flex flex-col gap-3">
                {course.curriculum.map((ch) => (
                  <div key={ch.id} className="border border-border rounded-xl overflow-hidden">
                    <button onClick={() => setExpandedChapter(expandedChapter === ch.id ? null : ch.id)}
                      className="w-full flex items-center justify-between p-4 text-left">
                      <span className="font-medium text-sm">{ch.title}</span>
                      {expandedChapter === ch.id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>
                    {expandedChapter === ch.id && (
                      <div className="border-t border-border">
                        {ch.modules.map((mod) => (
                          <button key={mod.id} className={`flex items-center gap-3 w-full px-4 py-3 border-b border-border/50 last:border-0 text-left hover:bg-surface/50 transition-colors ${currentModule?.id === mod.id ? 'bg-primary/5' : ''}`}
                            onClick={() => handleModuleClick(mod as any)}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${mod.completed ? 'bg-success/10' : 'bg-primary/10'}`}>
                              {mod.completed ? <CheckCircle size={14} className="text-success" /> : (mod.type === 'quiz' ? <HelpCircle size={14} className="text-primary" /> : <Play size={14} className="text-primary ml-0.5" />)}
                            </div>
                            <div className="flex-1">
                              <p className={`text-sm ${currentModule?.id === mod.id ? 'font-semibold text-primary' : ''}`}>{mod.title}</p>
                              <p className="text-xs text-text-muted">{mod.type === 'quiz' ? `${mod.questionCount} soal` : mod.duration}</p>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
            {activeTab === 'Q&A' && <div className="text-center py-10"><p className="text-text-muted text-sm">Belum ada diskusi</p></div>}
            {activeTab === 'Catatan' && <div className="text-center py-10"><p className="text-text-muted text-sm">Belum ada catatan</p></div>}
          </div>
        </div>

        {/* Sidebar: Curriculum (desktop only) */}
        <div className="hidden lg:block lg:col-span-1">
          <div className="sticky top-4 bg-white rounded-xl border border-border shadow-sm overflow-hidden">
            <h3 className="font-heading font-bold text-base p-4 border-b border-border">Kurikulum</h3>
            <div className="max-h-[calc(100vh-200px)] overflow-y-auto">
              {course.curriculum.map((ch) => (
                <div key={ch.id} className="border-b border-border/50 last:border-0">
                  <button onClick={() => setExpandedChapter(expandedChapter === ch.id ? null : ch.id)}
                    className="w-full flex items-center justify-between p-4 text-left hover:bg-surface/30 transition-colors">
                    <span className="font-medium text-sm">{ch.title}</span>
                    {expandedChapter === ch.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                  {expandedChapter === ch.id && ch.modules.map((mod) => (
                    <button key={mod.id} className={`flex items-center gap-3 w-full px-4 py-2.5 text-left hover:bg-surface/50 transition-colors ${currentModule?.id === mod.id ? 'bg-primary/5 border-l-2 border-primary' : 'border-l-2 border-transparent'}`}
                      onClick={() => handleModuleClick(mod as any)}>
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${mod.completed ? 'bg-success/10' : 'bg-primary/10'}`}>
                        {mod.completed ? <CheckCircle size={12} className="text-success" /> : (mod.type === 'quiz' ? <HelpCircle size={12} className="text-primary" /> : <Play size={12} className="text-primary ml-0.5" />)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-xs truncate ${currentModule?.id === mod.id ? 'font-semibold text-primary' : 'font-medium'}`}>{mod.title}</p>
                        <p className="text-[10px] text-text-muted">{mod.type === 'quiz' ? `${mod.questionCount} soal` : mod.duration}</p>
                      </div>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MateriKursus;
