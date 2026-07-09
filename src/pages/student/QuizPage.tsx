import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, CheckCircle2, XCircle, Grid, ChevronLeft, ChevronRight, AlertTriangle, Award, Loader2, HelpCircle } from 'lucide-react';
import { quizQuestions, courses } from '../../data/mockData';
import { useCourseProgress } from '../../contexts/CourseProgressContext';

const TIME_LIMIT = 5 * 60; // 5 minutes

const QuizPage: React.FC = () => {
  const navigate = useNavigate();
  const { courseId, moduleId } = useParams();
  
  // LocalStorage Keys
  const LS_KEY = `quiz-state-${courseId}-${moduleId}`;
  
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  
  const { markModuleCompleted } = useCourseProgress();
  
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);

  const total = quizQuestions.length;
  const correct = Object.entries(answers).filter(([i, a]) => quizQuestions[Number(i)].correctAnswer === a).length;
  const score = Math.round((correct / total) * 100);
  const isPassed = score >= 70;

  const course = courses.find(c => c.id === courseId);
  const flatModules = course?.curriculum.flatMap(ch => ch.modules) || [];
  const currentIdx = flatModules.findIndex(m => m.id === moduleId);
  const nextModule = flatModules[currentIdx + 1];

  // Load from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem(LS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.started && !parsed.finished) {
        setStarted(parsed.started);
        setCurrent(parsed.current || 0);
        setAnswers(parsed.answers || {});
        setTimeLeft(parsed.timeLeft || TIME_LIMIT);
      }
    }
  }, [LS_KEY]);

  // Save to LocalStorage
  useEffect(() => {
    if (started && !finished) {
      localStorage.setItem(LS_KEY, JSON.stringify({
        started, current, answers, timeLeft
      }));
    } else if (finished) {
      localStorage.removeItem(LS_KEY);
    }
  }, [started, current, answers, timeLeft, finished, LS_KEY]);

  // Timer Countdown
  useEffect(() => {
    if (started && !finished && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && !finished) {
      handleFinish();
    }
  }, [started, finished, timeLeft]);

  const handleNextModule = () => {
    if (nextModule) {
      if (nextModule.type === 'quiz') {
        navigate(`/student/quiz/${courseId}/${nextModule.id}`);
      } else {
        navigate(`/student/materi/${courseId}/${nextModule.id}`);
      }
    } else {
      navigate(`/student/kursus/${courseId}`);
    }
  };

  const handleAnswer = (optIndex: number) => {
    setAnswers({ ...answers, [current]: optIndex });
  };

  const handleNext = () => {
    if (current < total - 1) setCurrent(current + 1);
  };

  const handlePrev = () => {
    if (current > 0) setCurrent(current - 1);
  };

  const handleFinish = () => {
    setShowGrid(false);
    setIsSubmitting(true);
    setTimeout(() => {
       setIsSubmitting(false);
       setFinished(true);
       if (currentIdx !== -1 && isPassed && courseId && moduleId) {
          markModuleCompleted(courseId, moduleId);
          if (!nextModule) {
             setShowCertificateModal(true);
          }
       }
    }, 1000);
  };

  const handleRetake = () => {
    setFinished(false);
    setShowReview(false);
    setAnswers({});
    setCurrent(0);
    setTimeLeft(TIME_LIMIT);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // 1. START SCREEN
  if (!started) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center px-6 page-enter">
        <button onClick={() => navigate(-1)} className="absolute top-6 left-6 p-2 bg-white rounded-full shadow-sm hover:bg-surface-input transition-colors">
          <ArrowLeft size={24} className="text-text-secondary" />
        </button>
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-border/50 max-w-lg w-full text-center animate-fade-in border border-border/50">
          <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
            <span className="text-5xl">🧠</span>
          </div>
          <h1 className="font-heading text-3xl font-bold text-text-primary">Kuis Kompetensi</h1>
          <p className="text-text-secondary mt-3 leading-relaxed">Uji pemahaman Anda mengenai materi yang telah dipelajari. Anda membutuhkan skor minimal 70% untuk lulus.</p>
          
          <div className="flex items-center justify-center gap-6 mt-8 mb-10">
             <div className="flex flex-col items-center">
                <span className="text-xl font-bold text-text-primary">{total}</span>
                <span className="text-xs text-text-muted font-medium uppercase tracking-wider">Soal</span>
             </div>
             <div className="w-px h-8 bg-border" />
             <div className="flex flex-col items-center">
                <span className="text-xl font-bold text-text-primary">5 Menit</span>
                <span className="text-xs text-text-muted font-medium uppercase tracking-wider">Waktu</span>
             </div>
             <div className="w-px h-8 bg-border" />
             <div className="flex flex-col items-center">
                <span className="text-xl font-bold text-text-primary">70%</span>
                <span className="text-xs text-text-muted font-medium uppercase tracking-wider">Lulus</span>
             </div>
          </div>
          
          <button onClick={() => setStarted(true)} className="w-full py-4 bg-primary text-white font-bold text-lg rounded-2xl hover:bg-primary-dark active:scale-[0.98] transition-all shadow-lg shadow-primary/30">Mulai Ujian</button>
        </div>
      </div>
    );
  }

  // 2. CERTIFICATE MODAL
  if (showCertificateModal) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center px-6 page-enter">
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-border/50 max-w-lg w-full text-center animate-fade-in border border-border/50 relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-32 bg-primary/10" />
           <div className="relative z-10">
              <div className="w-28 h-28 bg-primary text-white shadow-primary/40 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl border-4 border-white">
                 <Award size={48} />
              </div>
              <h1 className="font-heading text-3xl font-bold text-text-primary mb-2">Selamat! 🎉</h1>
              <p className="text-text-secondary mb-8">
                 Anda telah berhasil menyelesaikan kursus <strong>{course?.title}</strong> dengan nilai kelulusan {score}%.
              </p>
              <button onClick={() => navigate('/student/sertifikat')} className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary-dark active:scale-[0.98] transition-all shadow-md shadow-primary/20 flex items-center justify-center gap-2">
                 <Award size={20} /> Lihat Sertifikat Anda
              </button>
           </div>
        </div>
      </div>
    );
  }

  // 3. FINISHED / RESULTS SCREEN
  if (finished && !showReview) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center px-6 page-enter">
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-border/50 max-w-lg w-full text-center animate-fade-in border border-border/50 relative overflow-hidden">
          {/* Decorative Background */}
          <div className={`absolute top-0 left-0 w-full h-32 ${isPassed ? 'bg-success/10' : 'bg-error/10'}`} />
          
          <div className="relative z-10">
            <div className={`w-28 h-28 ${isPassed ? 'bg-success text-white shadow-success/40' : 'bg-error text-white shadow-error/40'} rounded-full flex flex-col items-center justify-center mx-auto mb-6 shadow-xl border-4 border-white`}>
              <span className="text-4xl font-bold">{score}%</span>
            </div>
            
            <h1 className="font-heading text-3xl font-bold text-text-primary mb-2">
               {isPassed ? 'Lulus Ujian! 🎉' : 'Belum Lulus 😢'}
            </h1>
            <p className="text-text-secondary mb-8">
               Anda menjawab benar <strong>{correct}</strong> dari <strong>{total}</strong> pertanyaan.
            </p>

            <div className="flex flex-col gap-3">
               {isPassed ? (
                  <button onClick={handleNextModule} className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary-dark active:scale-[0.98] transition-all shadow-md shadow-primary/20">
                    {nextModule ? 'Modul Selanjutnya' : 'Selesaikan Kursus'}
                  </button>
               ) : (
                  <button onClick={handleRetake} className="w-full py-4 bg-accent text-white font-bold rounded-xl hover:bg-accent-dark active:scale-[0.98] transition-all shadow-md shadow-accent/20">
                    Coba Lagi
                  </button>
               )}
               <button onClick={() => setShowReview(true)} className="w-full py-4 bg-surface-input text-text-primary font-semibold rounded-xl hover:bg-surface-card transition-colors">
                  Review Jawaban
               </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. REVIEW MODE
  if (showReview) {
    return (
      <div className="min-h-screen bg-surface pb-24 page-enter">
         <div className="sticky top-0 bg-white border-b border-border z-40 shadow-sm">
            <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
               <button onClick={() => setShowReview(false)} className="flex items-center gap-2 font-medium text-text-secondary hover:text-primary transition-colors">
                  <ArrowLeft size={20} /> Kembali ke Hasil
               </button>
               <h2 className="font-heading font-bold text-lg hidden md:block">Review Jawaban</h2>
               <div className={`px-4 py-1.5 rounded-full font-bold text-sm ${isPassed ? 'bg-success/10 text-success' : 'bg-error/10 text-error'}`}>
                  Skor: {score}%
               </div>
            </div>
         </div>
         
         <div className="max-w-4xl mx-auto px-4 mt-8 flex flex-col gap-6">
            {quizQuestions.map((q, idx) => {
               const userAnswer = answers[idx];
               const isCorrect = userAnswer === q.correctAnswer;
               
               return (
                 <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-border/50">
                    <div className="flex items-start gap-4">
                       <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${isCorrect ? 'bg-success/10 text-success' : 'bg-error/10 text-error'}`}>
                          {isCorrect ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                       </div>
                       <div className="flex-1">
                          <h3 className="font-heading font-semibold text-lg mb-4">
                             <span className="text-text-muted mr-2">{idx + 1}.</span>{q.question}
                          </h3>
                          <div className="flex flex-col gap-2">
                             {q.options.map((opt, optIdx) => {
                                let styleClasses = "border-border/50 bg-white text-text-secondary";
                                let showIcon = null;
                                
                                if (optIdx === q.correctAnswer) {
                                   styleClasses = "border-success bg-success/5 text-success font-medium";
                                   showIcon = <CheckCircle2 size={18} className="text-success" />;
                                } else if (optIdx === userAnswer && !isCorrect) {
                                   styleClasses = "border-error bg-error/5 text-error font-medium";
                                   showIcon = <XCircle size={18} className="text-error" />;
                                } else if (optIdx === userAnswer && isCorrect) {
                                   // Already handled by correct condition, but explicitly showing icon
                                   showIcon = <CheckCircle2 size={18} className="text-success" />;
                                }

                                return (
                                  <div key={optIdx} className={`p-4 rounded-xl border flex items-center justify-between ${styleClasses}`}>
                                     <span>{opt}</span>
                                     {showIcon}
                                  </div>
                                );
                             })}
                          </div>
                          
                          {/* Explanation Box */}
                          <div className={`mt-4 p-4 rounded-xl text-sm ${isCorrect ? 'bg-success/10 text-success-dark' : 'bg-accent/10 text-accent-dark'}`}>
                             <div className="font-bold mb-1 flex items-center gap-2">
                                <HelpCircle size={16} /> Penjelasan
                             </div>
                             <p>Jawaban yang benar adalah <strong>{q.options[q.correctAnswer]}</strong>. Ini adalah kunci pemahaman fundamental untuk topik ini dan sering muncul dalam praktik pengembangan nyata.</p>
                          </div>
                       </div>
                    </div>
                 </div>
               );
            })}
         </div>
      </div>
    );
  }

  // 4. ACTIVE QUIZ (ZEN MODE)
  const q = quizQuestions[current];
  const isTimeCritical = timeLeft < 120; // less than 2 mins

  return (
    <div className="min-h-screen bg-surface flex flex-col page-enter">
      {/* Sticky Dynamic Header */}
      <div className="sticky top-0 bg-white border-b border-border z-40 shadow-sm px-4 md:px-8 py-4">
         <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-4">
               <div className="flex items-center gap-4">
                  <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-surface-input transition-colors text-text-secondary" title="Keluar dari Quiz">
                     <ArrowLeft size={20} />
                  </button>
                  <div>
                     <h1 className="font-heading font-bold md:text-lg">Kuis: {course?.title}</h1>
                     <p className="text-xs font-medium text-text-muted">Soal {current + 1} dari {total}</p>
                  </div>
               </div>
               
               <div className={`flex items-center gap-2 px-4 py-2 rounded-full font-mono font-bold text-lg shadow-inner transition-colors duration-500 ${isTimeCritical ? 'bg-accent/10 text-accent animate-pulse' : 'bg-primary/5 text-primary'}`}>
                  <Clock size={20} />
                  {formatTime(timeLeft)}
               </div>
            </div>
            
            {/* Smooth Progress Bar */}
            <div className="w-full h-2.5 bg-surface-input rounded-full overflow-hidden">
               <div 
                 className="h-full bg-primary rounded-full transition-all duration-500 ease-out" 
                 style={{ width: `${((current + 1) / total) * 100}%` }} 
               />
            </div>
         </div>
      </div>

      {/* Main Content Workspace */}
      <div className="flex-1 max-w-4xl w-full mx-auto px-4 md:px-8 py-8 md:py-12 flex flex-col justify-center">
         <div className="bg-white rounded-3xl p-6 md:p-10 shadow-lg shadow-border/30 border border-border/50">
            <h2 className="font-heading text-xl md:text-2xl font-bold text-text-primary leading-relaxed mb-8">
               <span className="text-primary mr-3">{current + 1}.</span>{q.question}
            </h2>
            
            <div className="flex flex-col gap-4">
               {q.options.map((opt, i) => {
                  const isSelected = answers[current] === i;
                  return (
                    <button 
                      key={i} 
                      onClick={() => handleAnswer(i)}
                      className={`group relative p-5 md:p-6 rounded-2xl border-2 text-left transition-all duration-200 w-full flex items-center justify-between ${isSelected ? 'border-primary bg-primary/5 shadow-md shadow-primary/10' : 'border-border/60 bg-white hover:border-primary/40 hover:bg-surface hover:shadow-sm'}`}
                    >
                      <span className={`text-base md:text-lg font-medium ${isSelected ? 'text-primary' : 'text-text-secondary group-hover:text-text-primary'}`}>
                         {opt}
                      </span>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${isSelected ? 'border-primary bg-primary text-white' : 'border-border/80 group-hover:border-primary/50 text-transparent'}`}>
                         <CheckCircle2 size={16} strokeWidth={3} />
                      </div>
                    </button>
                  );
               })}
            </div>
         </div>
      </div>

      {/* Grid Review Modal Overlay */}
      {showGrid && (
         <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6 pointer-events-none">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm pointer-events-auto transition-opacity" onClick={() => setShowGrid(false)} />
            <div className="bg-white w-full sm:w-[400px] rounded-t-3xl sm:rounded-3xl p-6 pointer-events-auto transform transition-transform z-10 shadow-2xl animate-fade-in sm:animate-none">
               <div className="flex items-center justify-between mb-6">
                  <h3 className="font-heading font-bold text-lg">Peta Soal</h3>
                  <button onClick={() => setShowGrid(false)} className="p-2 rounded-full hover:bg-surface-input"><XCircle size={20} className="text-text-secondary" /></button>
               </div>
               <div className="grid grid-cols-5 gap-3">
                  {quizQuestions.map((_, idx) => {
                     const isAnswered = answers[idx] !== undefined;
                     const isCurrent = current === idx;
                     return (
                        <button 
                           key={idx}
                           onClick={() => { setCurrent(idx); setShowGrid(false); }}
                           className={`aspect-square rounded-xl font-bold text-sm flex items-center justify-center transition-all ${isCurrent ? 'ring-2 ring-primary ring-offset-2' : ''} ${isAnswered ? 'bg-primary text-white' : 'bg-surface-input text-text-secondary hover:bg-border'}`}
                        >
                           {idx + 1}
                        </button>
                     );
                  })}
               </div>
               <div className="flex justify-center gap-6 mt-8 text-xs font-medium text-text-muted">
                  <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-primary" /> Dijawab</div>
                  <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-surface-input border border-border" /> Belum</div>
               </div>
            </div>
         </div>
      )}

      {/* Sticky Navigation Footer Dock */}
      <div className="sticky bottom-0 bg-white border-t border-border z-40 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] pb-safe">
         <div className="max-w-4xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
            <button 
              onClick={handlePrev} 
              disabled={current === 0}
              className="px-4 md:px-6 py-3 rounded-xl font-semibold text-text-secondary hover:bg-surface-input transition-colors disabled:opacity-30 disabled:hover:bg-transparent flex items-center gap-2"
            >
               <ChevronLeft size={20} /> <span className="hidden sm:inline">Sebelumnya</span>
            </button>
            
            <button 
               onClick={() => setShowGrid(true)}
               className="p-3 rounded-xl bg-surface-input text-text-secondary hover:bg-border transition-colors hover:text-primary flex items-center justify-center"
               title="Lihat Peta Soal"
            >
               <Grid size={22} />
            </button>

            {current < total - 1 ? (
               <button 
                 onClick={handleNext} 
                 className="px-6 md:px-8 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition-all flex items-center gap-2 shadow-md shadow-primary/20 active:scale-95"
               >
                  <span className="hidden sm:inline">Selanjutnya</span> <ChevronRight size={20} />
               </button>
            ) : (
               <button 
                 onClick={handleFinish} 
                 disabled={Object.keys(answers).length < total || isSubmitting}
                 className="px-8 py-3 bg-accent text-white font-bold rounded-xl hover:bg-accent-dark transition-all flex items-center gap-2 shadow-lg shadow-accent/30 disabled:opacity-50 disabled:shadow-none active:scale-95"
               >
                  {isSubmitting ? <Loader2 size={20} className="animate-spin" /> : 'Kumpulkan'}
               </button>
            )}
         </div>
      </div>
    </div>
  );
};

export default QuizPage;
