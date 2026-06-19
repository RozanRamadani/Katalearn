import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, HelpCircle, ChevronDown, ChevronUp, CheckCircle, ArrowRight, MessageSquare, Send, Clock, Bookmark, Loader2 } from 'lucide-react';
import { courses } from '../../data/mockData';
import type { VideoNote } from '../../types';
import { useCourseProgress } from '../../contexts/CourseProgressContext';

const MateriKursus: React.FC = () => {
  const { courseId, moduleId } = useParams();
  const navigate = useNavigate();
  const [expandedChapter, setExpandedChapter] = useState<string | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [newQuestion, setNewQuestion] = useState('');
  const [notes, setNotes] = useState<VideoNote[]>([]);
  const [newNoteText, setNewNoteText] = useState('');
  const [activeTab, setActiveTab] = useState<'qa' | 'notes'>('notes');
  
  const { markModuleCompleted } = useCourseProgress();
  
  const videoRef = useRef<HTMLVideoElement>(null);

  const course = courses.find((c) => c.id === courseId);
  if (!course) return <div className="p-5">Kursus tidak ditemukan</div>;

  // Flatten curriculum into sorted module list
  const flatModules = course.curriculum.flatMap((ch) => 
    ch.modules.map((m) => ({ ...m, chapterId: ch.id, chapterTitle: ch.title }))
  );

  // Determine current active module
  let currentModuleIdx = flatModules.findIndex(m => m.id === moduleId);
  
  if (currentModuleIdx === -1) {
    currentModuleIdx = flatModules.findIndex(m => !m.completed);
    if (currentModuleIdx === -1) currentModuleIdx = 0;
  }
  
  const currentModule = flatModules[currentModuleIdx];
  const nextModule = flatModules[currentModuleIdx + 1];
  const prevModule = flatModules[currentModuleIdx - 1];

  useEffect(() => {
    if (currentModule) {
      if (currentModule.chapterId !== expandedChapter) {
        setExpandedChapter(currentModule.chapterId);
      }
      setNotes(currentModule.notes || []);
    }
  }, [currentModule?.id]);

  // Handle Video Time Restoration
  useEffect(() => {
    if (currentModule?.type === 'video' && videoRef.current) {
      const savedTime = localStorage.getItem(`video-time-${course.id}-${currentModule.id}`);
      if (savedTime) {
        videoRef.current.currentTime = parseFloat(savedTime);
      }
    }
  }, [currentModule?.id]);

  const handleTimeUpdate = () => {
    if (videoRef.current && currentModule) {
      localStorage.setItem(`video-time-${course.id}-${currentModule.id}`, videoRef.current.currentTime.toString());
    }
  };

  const formatTime = (seconds: number) => {
    if (!seconds || isNaN(seconds)) return '00:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleVideoEnded = () => {
    if (courseId && currentModule) {
      markModuleCompleted(courseId, currentModule.id);
    }
    setIsTransitioning(true);
    setTimeout(() => {
      setIsTransitioning(false);
      handleNext();
    }, 2500);
  };

  const handleMarkCompleted = () => {
    if (courseId && currentModule) {
      markModuleCompleted(courseId, currentModule.id);
    }
    setIsTransitioning(true);
    setTimeout(() => {
      setIsTransitioning(false);
      handleNext();
    }, 2500);
  };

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

  const handleAskQuestion = () => {
    if (!newQuestion.trim()) return;
    setNewQuestion('');
    // Mocking question submission...
  };

  const handleSaveNote = () => {
    if (!newNoteText.trim() || !videoRef.current) return;
    const newNote: VideoNote = {
      id: `n-${Date.now()}`,
      timestamp: videoRef.current.currentTime,
      text: newNoteText.trim()
    };
    const updatedNotes = [...notes, newNote].sort((a, b) => a.timestamp - b.timestamp);
    setNotes(updatedNotes);
    if (currentModule) {
      currentModule.notes = updatedNotes;
    }
    setNewNoteText('');
  };

  const handleSeekToNote = (timestamp: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = timestamp;
      videoRef.current.play();
    }
  };

  const currentTimeStr = videoRef.current ? formatTime(videoRef.current.currentTime) : '00:00';

  return (
    <div className="min-h-screen bg-surface pb-20 lg:pb-8 page-enter relative">
      <div className="flex items-center justify-between px-4 md:px-8 py-3 bg-white border-b border-border/30 max-w-[1400px] mx-auto">
        <button onClick={() => navigate('/student/kursus-saya')} className="p-1 text-text-secondary hover:text-primary"><ArrowLeft size={22} /></button>
        <div className="text-center">
          <h1 className="font-heading font-semibold text-base truncate max-w-[200px] md:max-w-md">{course.title}</h1>
          <p className="text-xs text-text-muted">{currentModule?.chapterTitle}</p>
        </div>
        <div className="w-8" />
      </div>

      <div className="max-w-[1400px] mx-auto lg:grid lg:grid-cols-4 lg:gap-6 lg:px-8 lg:py-6">
        {/* Video / Player Area */}
        <div className="lg:col-span-3">
          {currentModule?.type === 'video' ? (
            <div className="w-full h-52 md:h-[400px] lg:h-[500px] bg-gray-900 lg:rounded-2xl overflow-hidden relative flex flex-col items-center justify-center shadow-md">
              {isTransitioning && (
                 <div className="absolute inset-0 z-20 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center animate-fade-in text-white">
                    <Loader2 size={48} className="animate-spin text-primary mb-4" />
                    <h3 className="font-heading text-xl font-bold">Memuat pelajaran selanjutnya...</h3>
                    <p className="text-text-muted mt-2">Harap tunggu sebentar</p>
                 </div>
              )}
              {currentModule.videoUrl ? (
                <video 
                  ref={videoRef}
                  src={currentModule.videoUrl} 
                  controls 
                  onTimeUpdate={handleTimeUpdate}
                  onEnded={handleVideoEnded}
                  className="w-full h-full object-cover bg-black" 
                  poster={course.thumbnail} 
                />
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
             <div className="w-full min-h-[400px] bg-surface-card border border-border lg:rounded-2xl p-6 md:p-8 flex flex-col shadow-sm relative overflow-hidden">
               {isTransitioning && (
                 <div className="absolute inset-0 z-20 bg-white/90 backdrop-blur-sm flex flex-col items-center justify-center animate-fade-in text-text-primary">
                    <Loader2 size={48} className="animate-spin text-primary mb-4" />
                    <h3 className="font-heading text-xl font-bold">Memuat pelajaran selanjutnya...</h3>
                    <p className="text-text-secondary mt-2">Harap tunggu sebentar</p>
                 </div>
               )}
               {currentModule.content ? (
                 <div className="prose prose-sm md:prose-base prose-primary max-w-none mb-12" dangerouslySetInnerHTML={{ __html: currentModule.content }} />
               ) : (
                 <div className="flex-1 flex flex-col items-center justify-center text-text-muted">
                    <p>Materi sedang disiapkan.</p>
                 </div>
               )}
               <div className="mt-auto pt-6 border-t border-border flex justify-end">
                 <button onClick={handleMarkCompleted} className="px-6 py-2.5 bg-primary text-white font-bold rounded-xl flex items-center gap-2 hover:bg-primary-dark transition-colors shadow-md shadow-primary/20">
                   <CheckCircle size={18} /> Tandai Selesai
                 </button>
               </div>
             </div>
          ) : (
            <div className="w-full h-52 md:h-[400px] lg:h-[500px] bg-surface-card border border-border lg:rounded-2xl overflow-hidden flex flex-col items-center justify-center p-6 text-center shadow-sm">
               <HelpCircle size={64} className="text-primary mb-6 animate-pulse" />
               <h3 className="font-heading text-2xl font-bold">{currentModule?.title}</h3>
               <p className="text-text-secondary mt-2 max-w-md mx-auto">Ini adalah kuis. Silakan kerjakan untuk menguji pemahaman Anda pada materi ini.</p>
               <button onClick={() => navigate(`/student/quiz/${course.id}/${currentModule?.id}`)} className="mt-8 px-8 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition-all transform hover:scale-105 shadow-lg shadow-primary/30">Mulai Kuis Sekarang</button>
            </div>
          )}

          <div className="px-5 lg:px-0 pt-6 flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div>
              <h2 className="font-heading text-xl md:text-2xl font-bold text-text-primary">{currentModule?.title}</h2>
              <p className="text-sm font-medium text-text-muted mt-1">{currentModule?.duration || `${currentModule?.questionCount} soal`}</p>
            </div>
          </div>
          
          <div className="px-5 lg:px-0 mt-6 flex items-center justify-between border-b border-border/50 pb-6">
            <button onClick={handlePrev} disabled={!prevModule} className="px-5 py-2.5 border border-border text-sm font-medium rounded-xl disabled:opacity-50 flex items-center gap-2 hover:bg-surface-input transition-colors">
              <ArrowLeft size={18} /> Sebelumnya
            </button>
            <button onClick={handleNext} disabled={!nextModule} className="px-6 py-2.5 bg-primary text-white text-sm font-semibold rounded-xl flex items-center gap-2 hover:bg-primary-dark transition-all active:scale-95 shadow-md shadow-primary/20">
               Lanjutkan <ArrowRight size={18} />
            </button>
          </div>

          {/* Tabbed Section */}
          <div className="px-5 lg:px-0 mt-8 mb-8">
            <div className="flex border-b border-border/50 mb-6">
               <button 
                 className={`pb-3 px-4 font-heading font-bold text-base md:text-lg flex items-center gap-2 transition-colors border-b-2 ${activeTab === 'notes' ? 'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-text-primary'}`}
                 onClick={() => setActiveTab('notes')}
               >
                 <Bookmark size={20} />
                 Catatan Video
               </button>
               <button 
                 className={`pb-3 px-4 font-heading font-bold text-base md:text-lg flex items-center gap-2 transition-colors border-b-2 ${activeTab === 'qa' ? 'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-text-primary'}`}
                 onClick={() => setActiveTab('qa')}
               >
                 <MessageSquare size={20} />
                 Diskusi & Q&A
               </button>
            </div>
            
            {activeTab === 'qa' ? (
              <div className="animate-fade-in">
                <div className="bg-white rounded-xl p-4 border border-border shadow-sm flex flex-col gap-3">
                  {currentModule?.type === 'video' && (
                    <div className="flex items-center gap-1.5 text-xs font-medium text-accent bg-accent/10 w-fit px-2.5 py-1 rounded-md">
                       <Clock size={12} />
                       <span>Pertanyaan akan ditautkan pada {currentTimeStr}</span>
                    </div>
                  )}
                  <div className="flex items-start gap-3">
                     <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face" alt="User" className="w-10 h-10 rounded-full border border-border object-cover" />
                     <div className="flex-1">
                       <textarea 
                         value={newQuestion}
                         onChange={(e) => setNewQuestion(e.target.value)}
                         placeholder="Ada pertanyaan mengenai materi ini?" 
                         className="w-full bg-surface-input border border-border rounded-xl p-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary min-h-[80px] resize-none"
                       />
                       <div className="flex justify-end mt-2">
                         <button onClick={handleAskQuestion} disabled={!newQuestion.trim()} className="px-4 py-2 bg-accent text-white font-medium text-sm rounded-lg flex items-center gap-2 hover:bg-accent-dark transition-colors disabled:opacity-50">
                           <Send size={14} /> Kirim Pertanyaan
                         </button>
                       </div>
                     </div>
                  </div>
                </div>

                {/* Mock Questions */}
                <div className="mt-6 flex flex-col gap-4">
                   <div className="bg-white p-4 rounded-xl border border-border shadow-sm">
                      <div className="flex items-center justify-between mb-2">
                         <div className="flex items-center gap-2">
                            <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face" alt="Student" className="w-8 h-8 rounded-full object-cover" />
                            <div>
                               <p className="text-sm font-semibold">Sarah M.</p>
                               <p className="text-xs text-text-muted">2 hari yang lalu</p>
                            </div>
                         </div>
                         {currentModule?.type === 'video' && (
                           <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded">03:45</span>
                         )}
                      </div>
                      <p className="text-sm text-text-secondary">Saya masih kurang paham bagian props vs state. Apakah state hanya bisa diubah di dalam komponen itu sendiri?</p>
                   </div>
                </div>
              </div>
            ) : (
              <div className="animate-fade-in">
                {currentModule?.type === 'video' ? (
                  <>
                    <div className="bg-white rounded-xl p-4 border border-border shadow-sm flex flex-col gap-3 mb-6">
                      <div className="flex items-center gap-1.5 text-xs font-medium text-primary bg-primary/10 w-fit px-2.5 py-1 rounded-md">
                         <Clock size={12} />
                         <span>Catatan ditautkan pada {currentTimeStr}</span>
                      </div>
                      <div className="flex-1">
                        <textarea 
                          value={newNoteText}
                          onChange={(e) => setNewNoteText(e.target.value)}
                          placeholder="Ketik catatan penting Anda di sini..." 
                          className="w-full bg-surface-input border border-border rounded-xl p-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary min-h-[80px] resize-none"
                        />
                        <div className="flex justify-end mt-2">
                          <button onClick={handleSaveNote} disabled={!newNoteText.trim()} className="px-4 py-2 bg-primary text-white font-medium text-sm rounded-lg flex items-center gap-2 hover:bg-primary-dark transition-colors disabled:opacity-50 shadow-sm">
                            <Bookmark size={14} /> Simpan Catatan
                          </button>
                        </div>
                      </div>
                    </div>
                    
                    {notes.length > 0 ? (
                      <div className="flex flex-col gap-3">
                        <h4 className="font-heading font-semibold text-text-primary text-sm mb-1">Catatan Tersimpan</h4>
                        {notes.map(note => (
                          <div key={note.id} className="bg-white p-4 rounded-xl border border-border shadow-sm hover:border-primary/50 transition-colors group cursor-pointer" onClick={() => handleSeekToNote(note.timestamp)}>
                            <div className="flex items-start gap-3">
                              <div className="bg-accent/10 text-accent font-semibold text-xs px-2 py-1 rounded-md mt-0.5 whitespace-nowrap">
                                {formatTime(note.timestamp)}
                              </div>
                              <p className="text-sm text-text-secondary flex-1">{note.text}</p>
                              <Play size={16} className="text-primary opacity-0 group-hover:opacity-100 transition-opacity mt-1" />
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-text-muted border-2 border-dashed border-border rounded-xl">
                        <p className="text-sm">Belum ada catatan untuk video ini.</p>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-center py-8 text-text-muted border border-border rounded-xl bg-surface-card">
                    <p className="text-sm">Catatan bertanda waktu hanya tersedia untuk materi video.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar: Curriculum (desktop & tablet) */}
        <div className="hidden lg:block lg:col-span-1">
          <div className="sticky top-6 bg-white rounded-2xl border border-border shadow-sm overflow-hidden flex flex-col max-h-[calc(100vh-100px)]">
            <h3 className="font-heading font-bold text-base p-5 border-b border-border bg-surface-card">Kurikulum Kursus</h3>
            <div className="overflow-y-auto flex-1 custom-scrollbar pb-4">
              {course.curriculum.map((ch, index) => (
                <div key={ch.id} className="border-b border-border/50 last:border-0">
                  <button onClick={() => setExpandedChapter(expandedChapter === ch.id ? null : ch.id)}
                    className="w-full flex items-center justify-between p-4 text-left hover:bg-surface-input transition-colors group">
                    <div>
                      <p className="text-xs font-semibold text-text-muted mb-0.5">BAB {index + 1}</p>
                      <span className="font-bold text-sm text-text-primary group-hover:text-primary transition-colors">{ch.title}</span>
                    </div>
                    {expandedChapter === ch.id ? <ChevronUp size={18} className="text-text-secondary" /> : <ChevronDown size={18} className="text-text-secondary" />}
                  </button>
                  {expandedChapter === ch.id && (
                    <div className="bg-surface/50 pb-2">
                      {ch.modules.map((mod) => (
                        <button key={mod.id} className={`flex items-start gap-3 w-full px-5 py-3 text-left transition-colors relative ${currentModule?.id === mod.id ? 'bg-primary/5' : 'hover:bg-surface-input'}`}
                          onClick={() => handleModuleClick(mod as any)}>
                          
                          {/* Active Indicator Bar */}
                          {currentModule?.id === mod.id && <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-md" />}

                          <div className={`w-6 h-6 mt-0.5 rounded-full flex items-center justify-center shrink-0 ${mod.completed ? 'bg-success/10' : (currentModule?.id === mod.id ? 'bg-primary text-white shadow-md' : 'bg-primary/10')}`}>
                            {mod.completed ? <CheckCircle size={14} className="text-success" /> : (mod.type === 'quiz' ? <HelpCircle size={12} className={currentModule?.id === mod.id ? 'text-white' : 'text-primary'} /> : <Play size={12} className={`ml-0.5 ${currentModule?.id === mod.id ? 'text-white' : 'text-primary'}`} />)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className={`text-sm leading-snug mb-1 ${currentModule?.id === mod.id ? 'font-bold text-primary' : 'font-medium text-text-secondary'}`}>{mod.title}</p>
                            <p className="text-[11px] font-medium text-text-muted flex items-center gap-1">
                              {mod.type === 'quiz' ? <HelpCircle size={10} /> : <Play size={10} />}
                              {mod.type === 'quiz' ? `${mod.questionCount} soal` : mod.duration}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile Curriculum Bottom Sheet (Mock toggle, for brevity we just show it below on mobile) */}
      <div className="lg:hidden mt-6 px-5 border-t border-border pt-6 pb-12 bg-white">
         <h3 className="font-heading font-bold text-lg mb-4">Daftar Modul</h3>
         <div className="flex flex-col gap-3">
            {course.curriculum.map((ch, index) => (
              <div key={ch.id} className="border border-border rounded-xl overflow-hidden shadow-sm">
                <button onClick={() => setExpandedChapter(expandedChapter === ch.id ? null : ch.id)}
                  className="w-full flex items-center justify-between p-4 text-left bg-surface-card">
                  <div>
                    <span className="font-bold text-sm">{ch.title}</span>
                  </div>
                  {expandedChapter === ch.id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
                {expandedChapter === ch.id && (
                  <div className="border-t border-border">
                    {ch.modules.map((mod) => (
                      <button key={mod.id} className={`flex items-start gap-3 w-full px-4 py-3 border-b border-border/50 last:border-0 text-left transition-colors ${currentModule?.id === mod.id ? 'bg-primary/5' : 'hover:bg-surface/50'}`}
                        onClick={() => handleModuleClick(mod as any)}>
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${mod.completed ? 'bg-success/10' : 'bg-primary/10'}`}>
                          {mod.completed ? <CheckCircle size={14} className="text-success" /> : (mod.type === 'quiz' ? <HelpCircle size={14} className="text-primary" /> : <Play size={14} className="text-primary ml-0.5" />)}
                        </div>
                        <div className="flex-1">
                          <p className={`text-sm ${currentModule?.id === mod.id ? 'font-bold text-primary' : 'font-medium'}`}>{mod.title}</p>
                          <p className="text-xs text-text-muted mt-0.5">{mod.type === 'quiz' ? `${mod.questionCount} soal` : mod.duration}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
      </div>
    </div>
  );
};

export default MateriKursus;
