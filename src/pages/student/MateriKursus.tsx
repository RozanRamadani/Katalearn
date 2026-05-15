import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { courses } from '../../data/mockData';

const MateriKursus: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [expandedChapter, setExpandedChapter] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('Materi');

  const course = courses.find((c) => c.id === id);
  if (!course) return <div className="p-5">Kursus tidak ditemukan</div>;

  const tabs = ['Materi', 'Q&A', 'Catatan'];

  return (
    <div className="min-h-screen bg-surface pb-20 lg:pb-8 page-enter">
      <div className="flex items-center justify-between px-4 md:px-8 py-3 bg-white border-b border-border/30 max-w-5xl mx-auto">
        <button onClick={() => navigate(-1)} className="p-1"><ArrowLeft size={22} /></button>
        <h1 className="font-heading font-semibold text-base">Materi Kursus</h1>
        <div className="w-8" />
      </div>

      <div className="max-w-5xl mx-auto lg:grid lg:grid-cols-3 lg:gap-6 lg:px-8 lg:py-6">
        {/* Video / Player Area */}
        <div className="lg:col-span-2">
          <div className="w-full h-52 md:h-64 lg:h-80 bg-gray-900 lg:rounded-xl overflow-hidden">
            <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover opacity-80" />
          </div>

          <div className="px-5 lg:px-0 pt-4">
            <h2 className="font-heading text-lg md:text-xl font-bold text-text-primary">{course.title}</h2>
            <p className="text-sm text-text-muted mt-1">{course.instructorName} • {course.duration}</p>

            <div className="mt-4">
              <div className="flex items-center justify-between text-sm mb-1.5">
                <span className="text-text-secondary">Progress Keseluruhan</span>
                <span className="font-semibold text-primary">{course.progress || 0}%</span>
              </div>
              <div className="w-full h-2 bg-surface-input rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full progress-bar" style={{ width: `${course.progress || 0}%` }} />
              </div>
            </div>
          </div>

          {/* Tabs - shown below video on mobile and tablet */}
          <div className="lg:hidden flex border-b border-border mt-4 px-5">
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
                          <button key={mod.id} className="flex items-center gap-3 w-full px-4 py-3 border-b border-border/50 last:border-0 text-left hover:bg-surface/50 transition-colors"
                            onClick={() => mod.type === 'quiz' ? navigate(`/student/quiz/${course.id}/${mod.id}`) : null}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${mod.completed ? 'bg-success/10' : 'bg-primary/10'}`}>
                              {mod.type === 'quiz' ? <HelpCircle size={14} className="text-primary" /> : <Play size={14} className="text-primary ml-0.5" />}
                            </div>
                            <div className="flex-1">
                              <p className="text-sm">{mod.title}</p>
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
                    <button key={mod.id} className="flex items-center gap-3 w-full px-4 py-2.5 text-left hover:bg-surface/50 transition-colors"
                      onClick={() => mod.type === 'quiz' ? navigate(`/student/quiz/${course.id}/${mod.id}`) : null}>
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${mod.completed ? 'bg-success/10' : 'bg-primary/10'}`}>
                        {mod.type === 'quiz' ? <HelpCircle size={12} className="text-primary" /> : <Play size={12} className="text-primary ml-0.5" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium truncate">{mod.title}</p>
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
