import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ImagePlus, ChevronRight, CheckCircle2, Plus, GripVertical, Trash2, Video, FileText, HelpCircle, Loader2, PlayCircle, Edit3, XCircle, Save, Settings, AlertTriangle } from 'lucide-react';
import { categories } from '../../data/mockData';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const SortableModule = ({ mod, chapterId, updateModuleTitle, deleteModule, setActiveQuizModuleId }: any) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: mod.id });
  const style = { transform: CSS.Transform.toString(transform), transition };
  return (
    <div ref={setNodeRef} style={style} className="flex items-center gap-4 bg-surface rounded-xl p-4 border border-border group relative z-10 bg-white">
       <button {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing text-border group-hover:text-text-muted hover:bg-surface-input p-1 rounded"><GripVertical size={20} /></button>
       <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
          mod.type === 'video' ? 'bg-blue-100 text-blue-600' :
          mod.type === 'text' ? 'bg-emerald-100 text-emerald-600' :
          'bg-purple-100 text-purple-600'
       }`}>
          {mod.type === 'video' && <PlayCircle size={18} />}
          {mod.type === 'text' && <FileText size={18} />}
          {mod.type === 'quiz' && <HelpCircle size={18} />}
       </div>
       <div className="flex-1">
          <input 
             type="text" 
             value={mod.title} 
             onChange={(e) => updateModuleTitle(chapterId, mod.id, e.target.value)}
             className="w-full bg-transparent border-none outline-none font-semibold text-text-primary text-sm focus:ring-2 focus:ring-primary/20 rounded px-2 py-1"
          />
       </div>
       <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all">
          {mod.type === 'quiz' && (
             <button onClick={() => setActiveQuizModuleId(mod.id)} className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 text-primary hover:bg-primary hover:text-white rounded-lg text-xs font-bold transition-colors">
                <Edit3 size={14} /> Edit Kuis
             </button>
          )}
          <button onClick={() => deleteModule(chapterId, mod.id)} className="p-2 text-text-muted hover:text-error rounded-lg">
             <Trash2 size={16} />
          </button>
       </div>
    </div>
  );
};

const SortableChapter = ({ chapter, chIdx, updateChapterTitle, deleteChapter, updateModuleTitle, deleteModule, setActiveQuizModuleId, addModule }: any) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: chapter.id });
  const style = { transform: CSS.Transform.toString(transform), transition };
  return (
    <div ref={setNodeRef} style={style} className="bg-white rounded-2xl shadow-sm border border-border/50 overflow-hidden relative z-0">
       <div className="bg-surface-input px-6 py-4 flex items-center gap-4 border-b border-border/50 group">
          <button {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing text-border group-hover:text-text-muted hover:bg-border p-1 rounded"><GripVertical size={20} /></button>
          <span className="font-bold text-text-muted">Bab {chIdx + 1}:</span>
          <input 
             type="text" 
             value={chapter.title} 
             onChange={(e) => updateChapterTitle(chapter.id, e.target.value)}
             className="flex-1 bg-transparent border-none outline-none font-bold text-lg text-text-primary focus:ring-2 focus:ring-primary/20 rounded px-2 py-1"
             placeholder="Judul Bab..."
          />
          <button onClick={() => deleteChapter(chapter.id)} className="p-2 text-text-muted hover:text-error hover:bg-error/10 rounded-lg transition-colors">
             <Trash2 size={18} />
          </button>
       </div>
       
       <div className="p-6 space-y-3">
          <SortableContext items={chapter.modules.map((m: any) => m.id)} strategy={verticalListSortingStrategy}>
             {chapter.modules.map((mod: any) => (
                <SortableModule key={mod.id} mod={mod} chapterId={chapter.id} updateModuleTitle={updateModuleTitle} deleteModule={deleteModule} setActiveQuizModuleId={setActiveQuizModuleId} />
             ))}
          </SortableContext>
          <div className="flex items-center gap-2 mt-4 pt-4 border-t border-dashed border-border/80">
             <button onClick={() => addModule(chapter.id, 'video')} className="flex items-center gap-2 px-4 py-2 bg-white border border-border rounded-lg text-sm font-semibold text-text-secondary hover:border-primary hover:text-primary transition-colors">
                <Video size={16} /> Video
             </button>
             <button onClick={() => addModule(chapter.id, 'text')} className="flex items-center gap-2 px-4 py-2 bg-white border border-border rounded-lg text-sm font-semibold text-text-secondary hover:border-primary hover:text-primary transition-colors">
                <FileText size={16} /> Teks
             </button>
             <button onClick={() => addModule(chapter.id, 'quiz')} className="flex items-center gap-2 px-4 py-2 bg-white border border-border rounded-lg text-sm font-semibold text-text-secondary hover:border-primary hover:text-primary transition-colors">
                <HelpCircle size={16} /> Kuis
             </button>
          </div>
       </div>
    </div>
  );
};

interface QuizQuestionDraft {
  id: string;
  stem: string;
  options: string[];
  correctOption: number | null;
  explanation: string;
}

interface QuizConfig {
  timeLimit: number;
  passingGrade: number;
  questions: QuizQuestionDraft[];
}

interface DraftModule {
  id: string;
  title: string;
  type: 'video' | 'text' | 'quiz';
  content?: string;
  quizData?: QuizConfig;
}

interface DraftChapter {
  id: string;
  title: string;
  modules: DraftModule[];
}

interface DraftCourse {
  title: string;
  category: string;
  level: string;
  price: string;
  description: string;
  thumbnail: string;
  curriculum: DraftChapter[];
}

const DRAFT_KEY = 'draft_course_kurt';

const CreateKursus: React.FC = () => {
  const navigate = useNavigate();
  
  // State initialization with LocalStorage
  const [currentStep, setCurrentStep] = useState(1);
  const [draft, setDraft] = useState<DraftCourse>(() => {
    const saved = localStorage.getItem(DRAFT_KEY);
    if (saved) return JSON.parse(saved);
    return {
      title: '',
      category: '',
      level: '',
      price: '',
      description: '',
      thumbnail: '',
      curriculum: []
    };
  });

  // UI States
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeQuizModuleId, setActiveQuizModuleId] = useState<string | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [quizError, setQuizError] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    
    const activeId = String(active.id);
    const overId = String(over.id);

    if (activeId.startsWith('ch_') && overId.startsWith('ch_')) {
       setDraft(prev => {
          const oldIndex = prev.curriculum.findIndex(ch => ch.id === activeId);
          const newIndex = prev.curriculum.findIndex(ch => ch.id === overId);
          return { ...prev, curriculum: arrayMove(prev.curriculum, oldIndex, newIndex) };
       });
    } else if (activeId.startsWith('mod_') && overId.startsWith('mod_')) {
       setDraft(prev => {
          const newCurriculum = [...prev.curriculum];
          const chIndex = newCurriculum.findIndex(ch => ch.modules.some(m => m.id === activeId));
          if (chIndex !== -1) {
             const oldIndex = newCurriculum[chIndex].modules.findIndex(m => m.id === activeId);
             const newIndex = newCurriculum[chIndex].modules.findIndex(m => m.id === overId);
             newCurriculum[chIndex] = {
                ...newCurriculum[chIndex],
                modules: arrayMove(newCurriculum[chIndex].modules, oldIndex, newIndex)
             };
          }
          return { ...prev, curriculum: newCurriculum };
       });
    }
  };

  // Save to LocalStorage automatically
  useEffect(() => {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  }, [draft]);

  const updateDraft = (field: keyof DraftCourse, value: any) => {
    setDraft(prev => ({ ...prev, [field]: value }));
  };

  const handleThumbnailUpload = () => {
    setIsUploading(true);
    setTimeout(() => {
      updateDraft('thumbnail', 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80');
      setIsUploading(false);
    }, 1500);
  };

  // Curriculum Handlers
  const addChapter = () => {
    const newChapter: DraftChapter = {
      id: `ch_${Date.now()}`,
      title: `Bab ${draft.curriculum.length + 1}`,
      modules: []
    };
    updateDraft('curriculum', [...draft.curriculum, newChapter]);
  };

  const updateChapterTitle = (chapterId: string, newTitle: string) => {
    updateDraft('curriculum', draft.curriculum.map(ch => ch.id === chapterId ? { ...ch, title: newTitle } : ch));
  };

  const deleteChapter = (chapterId: string) => {
    updateDraft('curriculum', draft.curriculum.filter(ch => ch.id !== chapterId));
  };

  const addModule = (chapterId: string, type: 'video' | 'text' | 'quiz') => {
    updateDraft('curriculum', draft.curriculum.map(ch => {
      if (ch.id === chapterId) {
        return {
          ...ch,
          modules: [...ch.modules, {
            id: `mod_${Date.now()}`,
            title: `Modul Baru (${type})`,
            type,
            quizData: type === 'quiz' ? { timeLimit: 15, passingGrade: 70, questions: [] } : undefined
          }]
        };
      }
      return ch;
    }));
  };

  const updateModuleTitle = (chapterId: string, moduleId: string, newTitle: string) => {
    updateDraft('curriculum', draft.curriculum.map(ch => {
      if (ch.id === chapterId) {
        return {
          ...ch,
          modules: ch.modules.map(mod => mod.id === moduleId ? { ...mod, title: newTitle } : mod)
        };
      }
      return ch;
    }));
  };

  const deleteModule = (chapterId: string, moduleId: string) => {
    updateDraft('curriculum', draft.curriculum.map(ch => {
      if (ch.id === chapterId) {
        return {
          ...ch,
          modules: ch.modules.filter(mod => mod.id !== moduleId)
        };
      }
      return ch;
    }));
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      localStorage.removeItem(DRAFT_KEY);
      setShowSuccessModal(true);
    }, 1500);
  };

  const formatRupiah = (value: string) => {
    const numeric = value.replace(/[^0-9]/g, '');
    return numeric.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = formatRupiah(e.target.value);
    updateDraft('price', val);
  };

  // Checklists for Step 3
  const isInfoComplete = draft.title && draft.category && draft.price && draft.description && draft.thumbnail;
  const isCurriculumComplete = draft.curriculum.length > 0 && draft.curriculum.every(ch => ch.modules.length > 0);
  const canSubmit = isInfoComplete && isCurriculumComplete;

  // --- Quiz Editor Methods ---
  const activeQuizChapter = draft.curriculum.find(ch => ch.modules.some(m => m.id === activeQuizModuleId));
  const activeQuizModule = activeQuizChapter?.modules.find(m => m.id === activeQuizModuleId);
  const activeQuizData = activeQuizModule?.quizData;

  const handleSaveQuiz = () => {
     if (!activeQuizData) return;
     for (let i = 0; i < activeQuizData.questions.length; i++) {
        const q = activeQuizData.questions[i];
        if (!q.stem.trim()) {
            setQuizError(`Pertanyaan ${i+1} tidak boleh kosong.`);
            return;
        }
        if (q.options.some(opt => !opt.trim())) {
            setQuizError(`Opsi jawaban pada Pertanyaan ${i+1} tidak boleh ada yang kosong.`);
            return;
        }
        if (q.correctOption === null) {
            setQuizError(`Silakan pilih jawaban benar pada Pertanyaan ${i+1}.`);
            return;
        }
     }
     setQuizError(null);
     setActiveQuizModuleId(null);
  };

  const updateActiveQuiz = (newData: Partial<QuizConfig>) => {
     if (!activeQuizChapter || !activeQuizModule || !activeQuizData) return;
     updateDraft('curriculum', draft.curriculum.map(ch => {
        if (ch.id === activeQuizChapter.id) {
           return {
              ...ch,
              modules: ch.modules.map(mod => {
                 if (mod.id === activeQuizModule.id) {
                    return { ...mod, quizData: { ...mod.quizData!, ...newData } };
                 }
                 return mod;
              })
           };
        }
        return ch;
     }));
  };

  const addQuizQuestion = () => {
     if (!activeQuizData) return;
     const newQ: QuizQuestionDraft = {
        id: `q_${Date.now()}`,
        stem: '',
        options: ['', '', '', ''],
        correctOption: null,
        explanation: ''
     };
     updateActiveQuiz({ questions: [...activeQuizData.questions, newQ] });
  };

  const updateQuizQuestion = (qId: string, updates: Partial<QuizQuestionDraft>) => {
     if (!activeQuizData) return;
     updateActiveQuiz({
        questions: activeQuizData.questions.map(q => q.id === qId ? { ...q, ...updates } : q)
     });
  };
  
  const updateQuizOption = (qId: string, optIndex: number, text: string) => {
     if (!activeQuizData) return;
     updateActiveQuiz({
        questions: activeQuizData.questions.map(q => {
           if (q.id === qId) {
              const newOpts = [...q.options];
              newOpts[optIndex] = text;
              return { ...q, options: newOpts };
           }
           return q;
        })
     });
  };

  const deleteQuizQuestion = (qId: string) => {
     if (!activeQuizData) return;
     updateActiveQuiz({
        questions: activeQuizData.questions.filter(q => q.id !== qId)
     });
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col page-enter">
      {/* Sticky Header with Stepper */}
      <div className="sticky top-0 bg-white border-b border-border/50 z-40 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-4">
          <div className="flex items-center gap-4 mb-4">
            <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-surface-input transition-colors text-text-secondary">
               <ArrowLeft size={20} />
            </button>
            <h1 className="font-heading font-bold md:text-xl">Buat Kursus Baru</h1>
            <div className="ml-auto text-xs font-medium text-text-muted bg-surface-input px-3 py-1 rounded-full">
              Disimpan otomatis sebagai Draf
            </div>
          </div>
          
          <div className="flex items-center justify-between relative">
             <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-surface-input -z-10 rounded-full" />
             <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-primary -z-10 rounded-full transition-all duration-300" style={{ width: `${((currentStep - 1) / 2) * 100}%` }} />
             
             {['Informasi Dasar', 'Kurikulum', 'Review & Rilis'].map((stepName, idx) => {
                const stepNum = idx + 1;
                const isActive = currentStep === stepNum;
                const isPassed = currentStep > stepNum;
                return (
                  <div key={stepNum} className="flex flex-col items-center gap-2">
                     <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors border-2 ${
                        isActive ? 'bg-white border-primary text-primary shadow-[0_0_0_4px_rgba(10,77,104,0.1)]' :
                        isPassed ? 'bg-primary border-primary text-white' : 'bg-white border-border text-text-muted'
                     }`}>
                        {isPassed ? <CheckCircle2 size={16} /> : stepNum}
                     </div>
                     <span className={`text-xs font-semibold hidden sm:block ${isActive ? 'text-primary' : isPassed ? 'text-text-primary' : 'text-text-muted'}`}>
                        {stepName}
                     </span>
                  </div>
                );
             })}
          </div>
        </div>
      </div>

      <div className="flex-1 max-w-4xl w-full mx-auto px-4 md:px-8 py-8 md:py-10 pb-32">
        {/* STEP 1: Landing Info */}
        {currentStep === 1 && (
          <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-border/50 animate-fade-in space-y-6">
            <div>
              <label className="block text-sm font-bold text-text-primary mb-2">Judul Kursus</label>
              <input type="text" placeholder="Masukkan judul kursus yang menarik..." value={draft.title} onChange={(e) => updateDraft('title', e.target.value)}
                className="w-full px-5 py-4 bg-surface rounded-xl text-text-primary outline-none border border-border focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium" maxLength={100} />
            </div>
            
            <div>
              <label className="block text-sm font-bold text-text-primary mb-2">Thumbnail Kursus</label>
              {draft.thumbnail ? (
                <div className="relative rounded-2xl overflow-hidden group">
                   <img src={draft.thumbnail} alt="Thumbnail" className="w-full h-64 object-cover" />
                   <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => updateDraft('thumbnail', '')} className="px-6 py-2 bg-white text-error font-bold rounded-lg hover:bg-error/10 transition-colors">Hapus Gambar</button>
                   </div>
                </div>
              ) : (
                <div onClick={handleThumbnailUpload} className={`border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center cursor-pointer transition-colors ${isUploading ? 'border-primary bg-primary/5' : 'border-border hover:border-primary hover:bg-surface-input'}`}>
                  {isUploading ? (
                     <div className="flex flex-col items-center text-primary">
                        <Loader2 size={40} className="animate-spin mb-4" />
                        <p className="font-bold">Mengunggah gambar...</p>
                     </div>
                  ) : (
                     <>
                        <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mb-4 shadow-sm"><ImagePlus size={32} className="text-primary" /></div>
                        <p className="font-bold text-text-primary">Klik atau drag gambar ke sini</p>
                     </>
                  )}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-bold text-text-primary mb-2">Kategori</label>
                <select value={draft.category} onChange={(e) => updateDraft('category', e.target.value)}
                  className="w-full px-5 py-4 bg-surface rounded-xl text-text-primary outline-none border border-border focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium appearance-none">
                  <option value="">Pilih kategori...</option>
                  {categories.filter(c => c !== 'Semua').map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-text-primary mb-2">Level</label>
                <select value={draft.level} onChange={(e) => updateDraft('level', e.target.value)} className="w-full px-5 py-4 bg-surface rounded-xl text-text-primary outline-none border border-border focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium appearance-none">
                  <option value="">Pilih level...</option>
                  <option value="Pemula">Pemula</option><option value="Menengah">Menengah</option><option value="Lanjutan">Lanjutan</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-text-primary mb-2">Harga</label>
                <div className="relative">
                   <span className="absolute left-5 top-1/2 -translate-y-1/2 font-bold text-text-muted">Rp</span>
                   <input type="text" placeholder="0" value={draft.price} onChange={handlePriceChange}
                     className="w-full pl-12 pr-5 py-4 bg-surface rounded-xl text-text-primary outline-none border border-border focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-bold" />
                </div>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-bold text-text-primary mb-2">Deskripsi Kursus</label>
              <textarea placeholder="Jelaskan apa yang akan dipelajari siswa di kursus ini..." value={draft.description} onChange={(e) => updateDraft('description', e.target.value)}
                rows={6} className="w-full px-5 py-4 bg-surface rounded-xl text-text-primary outline-none border border-border focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium resize-none" />
            </div>
          </div>
        )}

        {/* STEP 2: Curriculum Builder */}
        {currentStep === 2 && (
          <div className="animate-fade-in space-y-6">
             <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext items={draft.curriculum.map(c => c.id)} strategy={verticalListSortingStrategy}>
                   {draft.curriculum.map((chapter, chIdx) => (
                      <SortableChapter key={chapter.id} chapter={chapter} chIdx={chIdx} updateChapterTitle={updateChapterTitle} deleteChapter={deleteChapter} updateModuleTitle={updateModuleTitle} deleteModule={deleteModule} setActiveQuizModuleId={setActiveQuizModuleId} addModule={addModule} />
                   ))}
                </SortableContext>
             </DndContext>

             <button onClick={addChapter} className="w-full py-5 border-2 border-dashed border-border rounded-2xl font-bold text-text-secondary hover:text-primary hover:border-primary hover:bg-primary/5 transition-all flex items-center justify-center gap-2">
                <Plus size={20} /> Tambah Bab Baru
             </button>
          </div>
        )}

        {/* STEP 3: Review & Publish */}
        {currentStep === 3 && (
          <div className="animate-fade-in space-y-6">
             <div className="bg-white rounded-3xl p-8 shadow-sm border border-border/50 text-center">
                <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
                   <CheckCircle2 size={40} className="text-success" />
                </div>
                <h2 className="font-heading font-bold text-2xl text-text-primary mb-2">Review Kursus</h2>
             </div>

             <div className="bg-white rounded-3xl p-8 shadow-sm border border-border/50">
                <h3 className="font-bold text-lg mb-6 border-b border-border/50 pb-4">Checklist Kesubmisi</h3>
                <div className="space-y-4">
                   <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                         <div className={`w-6 h-6 rounded-full flex items-center justify-center ${isInfoComplete ? 'bg-success text-white' : 'bg-surface-input border border-border text-transparent'}`}><CheckCircle2 size={14} /></div>
                         <span className="font-medium text-text-secondary">Informasi Dasar (Judul, Harga, Thumbnail)</span>
                      </div>
                   </div>
                   <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                         <div className={`w-6 h-6 rounded-full flex items-center justify-center ${isCurriculumComplete ? 'bg-success text-white' : 'bg-surface-input border border-border text-transparent'}`}><CheckCircle2 size={14} /></div>
                         <span className="font-medium text-text-secondary">Kurikulum & Modul ({draft.curriculum.length} Bab)</span>
                      </div>
                   </div>
                </div>
                {!canSubmit && (
                   <div className="mt-8 bg-error/10 text-error-dark p-4 rounded-xl flex items-start gap-3">
                      <p className="text-sm font-medium">Anda harus melengkapi semua field wajib.</p>
                   </div>
                )}
             </div>
          </div>
        )}
      </div>

      {/* Sticky Bottom Dock */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border z-40 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] pb-safe">
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between gap-4">
          <button 
             onClick={() => setCurrentStep(prev => prev - 1)}
             className={`px-6 py-3.5 rounded-xl font-bold text-text-secondary hover:bg-surface-input transition-colors flex items-center gap-2 ${currentStep === 1 ? 'invisible' : ''}`}
          >
             <ArrowLeft size={20} /> Sebelumnya
          </button>

          {currentStep < 3 ? (
             <button onClick={() => setCurrentStep(prev => prev + 1)} className="px-8 py-3.5 bg-primary text-white font-bold rounded-xl hover:bg-primary-dark transition-transform active:scale-95 shadow-md shadow-primary/20 flex items-center gap-2">
                Lanjut <ChevronRight size={20} />
             </button>
          ) : (
             <button onClick={handleSubmit} disabled={!canSubmit || isSubmitting} className="px-8 py-3.5 bg-accent text-white font-bold rounded-xl hover:bg-accent-dark transition-transform active:scale-95 shadow-lg shadow-accent/30 flex items-center gap-2 disabled:opacity-50">
                {isSubmitting ? <Loader2 size={20} className="animate-spin" /> : 'Kirim ke Admin'}
             </button>
          )}
        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* 📝 INTERACTIVE QUIZ BUILDER MODAL */}
      {/* ---------------------------------------------------- */}
      {activeQuizModuleId && activeQuizData && activeQuizModule && (
         <div className="fixed inset-0 z-50 flex flex-col bg-surface overflow-hidden">
            <div className="bg-white border-b border-border/50 px-6 py-4 flex items-center justify-between shadow-sm shrink-0">
               <div className="flex items-center gap-4">
                  <button onClick={() => setActiveQuizModuleId(null)} className="p-2 -ml-2 rounded-full hover:bg-surface-input text-text-secondary"><ArrowLeft size={20} /></button>
                  <div>
                     <h2 className="font-heading font-bold text-lg flex items-center gap-2"><HelpCircle className="text-primary" /> Editor Kuis: {activeQuizModule.title}</h2>
                     <p className="text-xs text-text-muted">{activeQuizData.questions.length} Pertanyaan Ditambahkan</p>
                  </div>
               </div>
               <button onClick={handleSaveQuiz} className="px-6 py-2.5 bg-primary text-white font-bold rounded-xl hover:bg-primary-dark flex items-center gap-2 shadow-md shadow-primary/20">
                  <Save size={18} /> Simpan Kuis
               </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
               <div className="max-w-4xl mx-auto space-y-8 pb-32">
                  
                  {quizError && (
                     <div className="bg-error/10 text-error-dark p-4 rounded-xl flex items-center gap-3 animate-fade-in border border-error/20">
                        <AlertTriangle size={20} />
                        <span className="font-bold text-sm">{quizError}</span>
                     </div>
                  )}

                  {/* Configuration Area */}
                  <div className="bg-white rounded-3xl p-6 shadow-sm border border-border/50 flex gap-6">
                     <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0"><Settings className="text-primary" /></div>
                     <div className="grid grid-cols-2 gap-6 flex-1">
                        <div>
                           <label className="block text-sm font-bold text-text-primary mb-2">Batas Waktu (Menit)</label>
                           <input 
                              type="number" 
                              value={activeQuizData.timeLimit} 
                              onChange={(e) => updateActiveQuiz({ timeLimit: Number(e.target.value) })}
                              className="w-full border border-border rounded-xl p-3 bg-surface focus:outline-none focus:border-primary font-bold" 
                           />
                        </div>
                        <div>
                           <label className="block text-sm font-bold text-text-primary mb-2">Nilai Kelulusan Minimum (%)</label>
                           <input 
                              type="number" 
                              value={activeQuizData.passingGrade} 
                              onChange={(e) => updateActiveQuiz({ passingGrade: Number(e.target.value) })}
                              className="w-full border border-border rounded-xl p-3 bg-surface focus:outline-none focus:border-primary font-bold text-success" 
                           />
                        </div>
                     </div>
                  </div>

                  {/* Question Stacks */}
                  {activeQuizData.questions.map((q, qIdx) => (
                     <div key={q.id} className="bg-white rounded-3xl shadow-md border border-border/80 overflow-hidden animate-fade-in relative">
                        <div className="absolute top-0 left-0 w-2 h-full bg-primary" />
                        <div className="bg-surface-input px-6 py-3 border-b border-border/50 flex items-center justify-between">
                           <span className="font-bold text-text-secondary pl-2">Pertanyaan {qIdx + 1}</span>
                           <button onClick={() => deleteQuizQuestion(q.id)} className="p-2 text-text-muted hover:text-error hover:bg-error/10 rounded-lg transition-colors"><Trash2 size={16} /></button>
                        </div>
                        
                        <div className="p-6 md:p-8 space-y-6">
                           <div>
                              <textarea 
                                 value={q.stem}
                                 onChange={(e) => updateQuizQuestion(q.id, { stem: e.target.value })}
                                 placeholder="Tulis pertanyaan Anda di sini..."
                                 className="w-full border border-border rounded-2xl p-4 bg-surface focus:outline-none focus:border-primary text-text-primary font-medium resize-none"
                                 rows={3}
                              />
                           </div>

                           <div className="grid grid-cols-1 gap-4">
                              {q.options.map((opt, optIdx) => {
                                 const isCorrect = q.correctOption === optIdx;
                                 return (
                                    <div key={optIdx} className={`flex items-center gap-3 p-3 rounded-2xl border-2 transition-all ${isCorrect ? 'border-success bg-success/5' : 'border-border/50 bg-surface'}`}>
                                       <button 
                                          onClick={() => updateQuizQuestion(q.id, { correctOption: optIdx })}
                                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${isCorrect ? 'border-success bg-success text-white' : 'border-border bg-white text-transparent'}`}
                                       >
                                          <CheckCircle2 size={16} strokeWidth={3} />
                                       </button>
                                       <input 
                                          type="text" 
                                          value={opt}
                                          onChange={(e) => updateQuizOption(q.id, optIdx, e.target.value)}
                                          placeholder={`Pilihan ${['A', 'B', 'C', 'D'][optIdx]}`}
                                          className="flex-1 bg-transparent border-none outline-none font-medium text-text-primary"
                                       />
                                    </div>
                                 );
                              })}
                           </div>

                           <div>
                              <label className="block text-sm font-bold text-text-secondary mb-2 flex items-center gap-2"><FileText size={16} /> Penjelasan (Opsional)</label>
                              <textarea 
                                 value={q.explanation}
                                 onChange={(e) => updateQuizQuestion(q.id, { explanation: e.target.value })}
                                 placeholder="Jelaskan mengapa opsi tersebut benar..."
                                 className="w-full border border-border rounded-xl p-4 bg-surface-input focus:outline-none focus:bg-white focus:border-primary text-sm resize-none text-text-secondary"
                                 rows={2}
                              />
                           </div>
                        </div>
                     </div>
                  ))}

                  <button onClick={addQuizQuestion} className="w-full py-5 border-2 border-dashed border-primary/50 text-primary bg-primary/5 rounded-3xl font-bold hover:bg-primary/10 transition-colors flex items-center justify-center gap-2">
                     <Plus size={20} /> Tambah Pertanyaan
                  </button>
               </div>
            </div>
         </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* 🎉 SUCCESS SUBMISSION MODAL */}
      {/* ---------------------------------------------------- */}
      {showSuccessModal && (
         <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in" />
            <div className="bg-white rounded-3xl p-8 shadow-2xl max-w-md w-full relative z-10 animate-fade-in text-center border border-border/50">
               <div className="w-24 h-24 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={48} className="text-success" />
               </div>
               <h2 className="font-heading text-2xl font-bold text-text-primary mb-2">Kursus Terkirim!</h2>
               <p className="text-text-secondary mb-8">Kursus Anda berhasil disimpan dan dikirim ke Admin untuk ditinjau. Anda akan mendapatkan notifikasi setelah disetujui.</p>
               <button onClick={() => navigate('/instructor/konten')} className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary-dark transition-transform active:scale-95 shadow-md shadow-primary/20">
                  Kembali ke Dashboard Konten
               </button>
            </div>
         </div>
      )}
    </div>
  );
};

export default CreateKursus;
