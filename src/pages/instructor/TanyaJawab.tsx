import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, Filter, MessageSquare, Clock, PlayCircle, Send, XCircle, MoreVertical, CheckCircle2, AlertCircle } from 'lucide-react';
import { currentStudent } from '../../data/mockData';

// Mock Data
const mockQuestions = [
  {
    id: 'q1',
    studentName: 'Budi Santoso',
    studentAvatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop',
    courseName: 'React Developer Bootcamp',
    moduleTitle: 'State & Props',
    timePosted: '2 jam yang lalu',
    status: 'unanswered',
    isImportant: true,
    subject: 'Bingung tentang perbedaan State dan Props',
    messages: [
      { sender: 'student', text: 'Halo instruktur, saya agak bingung membedakan kapan harus menggunakan State dan kapan Props. Di menit 04:20 dijelaskan tentang passing data, tapi kenapa tidak pakai state saja?', timestamp: '04:20', time: '14:30' }
    ]
  },
  {
    id: 'q2',
    studentName: 'Siti Aminah',
    studentAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    courseName: 'UI/UX Design Masterclass',
    moduleTitle: 'Figma Auto Layout',
    timePosted: '1 hari yang lalu',
    status: 'answered',
    isImportant: false,
    subject: 'Auto layout selalu berantakan kalau di-resize',
    messages: [
      { sender: 'student', text: 'Bagaimana cara membuat card tidak terpotong saat layar di-resize?', time: '09:15' },
      { sender: 'instructor', text: 'Pastikan constraint disetel ke Left & Right, atau gunakan Fill Container pada child elements di dalam Auto Layout tersebut.', time: '10:00' }
    ]
  }
];

const quickReplies = [
  "Terima kasih pertanyaannya! Silakan cek modul berikutnya karena saya membahas ini secara detail.",
  "Pertanyaan bagus. Jawabannya adalah karena React menganut one-way data binding.",
  "Bisa tolong lampirkan screenshot kodenya agar saya bisa bantu cek?",
];

const TanyaJawab: React.FC = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'unanswered' | 'important'>('all');
  const [activeQId, setActiveQId] = useState<string>(mockQuestions[0].id);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [replyText, setReplyText] = useState('');
  
  const [questions, setQuestions] = useState(mockQuestions);

  const activeThread = questions.find(q => q.id === activeQId);

  const filteredQuestions = questions.filter(q => {
    if (filter === 'unanswered') return q.status === 'unanswered';
    if (filter === 'important') return q.isImportant;
    return true;
  });

  const handleSendReply = () => {
    if (!replyText.trim() || !activeThread) return;
    
    setQuestions(prev => prev.map(q => {
      if (q.id === activeQId) {
        return {
          ...q,
          status: 'answered',
          messages: [
            ...q.messages,
            { sender: 'instructor', text: replyText, time: 'Baru saja' }
          ]
        };
      }
      return q;
    }));
    setReplyText('');
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col page-enter">
      {/* Header */}
      <div className="bg-white border-b border-border/50 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
             <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-text-secondary hover:bg-surface-input rounded-full transition-colors lg:hidden"><ArrowLeft size={20} /></button>
             <h1 className="font-heading font-bold text-lg flex items-center gap-2"><MessageSquare className="text-primary" /> Tanya Jawab</h1>
          </div>
        </div>
      </div>

      {/* Dual Pane Layout */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex h-[calc(100vh-60px)] overflow-hidden">
        
        {/* Left Pane: Thread List */}
        <div className={`w-full lg:w-[400px] flex flex-col bg-white border-r border-border/50 shrink-0 ${activeQId && 'hidden lg:flex'}`}>
           <div className="p-4 border-b border-border/50 space-y-4">
              <div className="relative">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                 <input 
                    type="text" 
                    placeholder="Cari diskusi..." 
                    className="w-full pl-10 pr-4 py-2.5 bg-surface-input border border-transparent rounded-xl focus:outline-none focus:border-primary focus:bg-white transition-all text-sm"
                 />
              </div>
              <div className="flex bg-surface-input p-1 rounded-lg">
                 <button onClick={() => setFilter('all')} className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all ${filter === 'all' ? 'bg-white shadow-sm text-text-primary' : 'text-text-secondary'}`}>Semua</button>
                 <button onClick={() => setFilter('unanswered')} className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all ${filter === 'unanswered' ? 'bg-white shadow-sm text-primary' : 'text-text-secondary'}`}>Belum Dijawab</button>
                 <button onClick={() => setFilter('important')} className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all ${filter === 'important' ? 'bg-white shadow-sm text-accent' : 'text-text-secondary'}`}>Penting</button>
              </div>
           </div>

           <div className="flex-1 overflow-y-auto custom-scrollbar">
              {filteredQuestions.map((q) => (
                 <button 
                    key={q.id} 
                    onClick={() => setActiveQId(q.id)}
                    className={`w-full p-4 text-left border-b border-border/40 hover:bg-surface-input transition-colors ${activeQId === q.id ? 'bg-primary/5 border-l-4 border-l-primary' : 'border-l-4 border-l-transparent'}`}
                 >
                    <div className="flex justify-between items-start mb-2">
                       <div className="flex items-center gap-2">
                          <img src={q.studentAvatar} alt={q.studentName} className="w-8 h-8 rounded-full object-cover" />
                          <div>
                             <p className="text-sm font-bold text-text-primary line-clamp-1">{q.studentName}</p>
                             <p className="text-[10px] text-text-muted">{q.timePosted}</p>
                          </div>
                       </div>
                       {q.status === 'unanswered' && <span className="w-2.5 h-2.5 rounded-full bg-error" />}
                    </div>
                    <p className="text-sm font-semibold text-text-primary line-clamp-2 leading-snug">{q.subject}</p>
                    <div className="flex items-center gap-2 mt-3">
                       <span className="text-[10px] font-medium px-2 py-0.5 bg-surface rounded text-text-secondary line-clamp-1">{q.courseName}</span>
                       {q.isImportant && <AlertCircle size={14} className="text-accent" />}
                    </div>
                 </button>
              ))}
           </div>
        </div>

        {/* Right Pane: Active Thread */}
        <div className={`flex-1 flex flex-col bg-surface ${!activeQId && 'hidden lg:flex'}`}>
           {activeThread ? (
              <>
                 {/* Thread Header */}
                 <div className="bg-white px-6 py-4 border-b border-border/50 shrink-0 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                       <button onClick={() => setActiveQId('')} className="lg:hidden p-2 -ml-2 rounded-full hover:bg-surface-input"><ArrowLeft size={20} /></button>
                       <div>
                          <h2 className="font-heading font-bold text-lg">{activeThread.subject}</h2>
                          <p className="text-xs font-medium text-primary flex items-center gap-1 mt-0.5"><PlayCircle size={12} /> Modul: {activeThread.moduleTitle}</p>
                       </div>
                    </div>
                    <button className="p-2 text-text-muted hover:text-text-primary rounded-lg"><MoreVertical size={20} /></button>
                 </div>

                 {/* Messages Area */}
                 <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {activeThread.messages.map((msg, idx) => (
                       <div key={idx} className={`flex gap-4 max-w-[85%] ${msg.sender === 'instructor' ? 'ml-auto flex-row-reverse' : ''}`}>
                          <img 
                             src={msg.sender === 'instructor' ? 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100' : activeThread.studentAvatar} 
                             alt="Avatar" 
                             className="w-10 h-10 rounded-full object-cover shrink-0" 
                          />
                          <div className={`flex flex-col ${msg.sender === 'instructor' ? 'items-end' : 'items-start'}`}>
                             <div className="flex items-center gap-2 mb-1 px-1">
                                <span className="text-xs font-bold text-text-secondary">{msg.sender === 'instructor' ? 'Anda' : activeThread.studentName}</span>
                                <span className="text-[10px] text-text-muted">{msg.time}</span>
                             </div>
                             <div className={`p-4 rounded-2xl text-sm leading-relaxed ${msg.sender === 'instructor' ? 'bg-primary text-white rounded-tr-sm' : 'bg-white border border-border/50 text-text-primary rounded-tl-sm shadow-sm'}`}>
                                <p>{msg.text}</p>
                                
                                {/* Contextual Timestamp Badge */}
                                {'timestamp' in msg && msg.timestamp && (
                                   <button 
                                      onClick={() => setShowVideoModal(true)}
                                      className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-accent/10 border border-accent/20 text-accent-dark rounded-lg text-xs font-bold hover:bg-accent hover:text-white transition-colors"
                                   >
                                      <Clock size={14} /> ⏱️ Menit {msg.timestamp}
                                   </button>
                                )}
                             </div>
                          </div>
                       </div>
                    ))}
                 </div>

                 {/* Reply Console */}
                 <div className="bg-white border-t border-border/50 p-4 shrink-0">
                    <div className="flex gap-2 mb-3 overflow-x-auto custom-scrollbar pb-2">
                       {quickReplies.map((reply, i) => (
                          <button key={i} onClick={() => setReplyText(reply)} className="shrink-0 px-3 py-1.5 bg-surface-input border border-border hover:border-primary text-xs font-medium text-text-secondary hover:text-primary rounded-full transition-colors whitespace-nowrap">
                             {reply.substring(0, 30)}...
                          </button>
                       ))}
                    </div>
                    <div className="flex gap-3">
                       <textarea 
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder="Tulis balasan Anda di sini..."
                          className="flex-1 bg-surface-input border border-transparent focus:border-primary focus:bg-white rounded-xl p-3 text-sm outline-none resize-none custom-scrollbar"
                          rows={2}
                       />
                       <button onClick={handleSendReply} disabled={!replyText.trim()} className="px-5 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors disabled:opacity-50 flex items-center justify-center shrink-0">
                          <Send size={20} />
                       </button>
                    </div>
                 </div>
              </>
           ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-text-muted p-6 text-center">
                 <MessageSquare size={64} className="mb-4 opacity-20" />
                 <p className="font-bold text-lg text-text-secondary">Pilih diskusi</p>
                 <p className="text-sm">Pilih pesan di samping kiri untuk mulai membaca dan membalas pertanyaan siswa.</p>
              </div>
           )}
        </div>
      </div>

      {/* Video Context Modal */}
      {showVideoModal && (
         <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" onClick={() => setShowVideoModal(false)} />
            <div className="bg-surface rounded-2xl w-full max-w-4xl z-10 overflow-hidden shadow-2xl animate-fade-in">
               <div className="bg-black text-white px-4 py-3 flex justify-between items-center">
                  <div>
                     <p className="font-bold text-sm">Review Konteks Video</p>
                     <p className="text-xs text-white/60">Menit 04:20 - State & Props</p>
                  </div>
                  <button onClick={() => setShowVideoModal(false)} className="hover:bg-white/20 p-1 rounded-full"><XCircle size={24} /></button>
               </div>
               <div className="aspect-video bg-black flex items-center justify-center relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <PlayCircle size={64} className="text-white/80" />
                  {/* Mock progress bar */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                     <div className="h-full bg-primary" style={{ width: '35%' }} />
                     <div className="absolute top-1/2 left-[35%] -translate-y-1/2 -translate-x-1/2 w-3 h-3 bg-white rounded-full" />
                  </div>
               </div>
            </div>
         </div>
      )}
    </div>
  );
};

export default TanyaJawab;
