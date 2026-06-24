import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, Download, Code2, Palette, CheckCircle2, Loader2, BookOpen } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { courses } from '../../data/mockData';

const CertificateViewer: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [course, setCourse] = useState<typeof courses[0] | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const found = courses.find(c => c.id === id);
    if (found) setCourse(found);
  }, [id]);

  const handleShare = () => {
    const url = `${window.location.origin}/shared/certificate/${id}`;
    navigator.clipboard.writeText(url).then(() => {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    });
  };

  const handleDownload = () => {
    setIsDownloading(true);
    // Simulate high-res PDF generation
    setTimeout(() => {
      setIsDownloading(false);
      // Logic for actual download would go here
    }, 1500);
  };

  if (!course) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <p className="text-text-muted">Memuat sertifikat...</p>
      </div>
    );
  }

  const isTech = course.category === 'Teknologi';

  return (
    <div className="min-h-screen bg-surface pb-20 page-enter relative overflow-hidden">
      {/* Toast Notification */}
      <div className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-slate-800 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 transition-all duration-300 ${
        showToast ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0 pointer-events-none'
      }`}>
        <CheckCircle2 size={20} className="text-green-400" />
        <span className="text-sm font-semibold">Tautan berhasil disalin!</span>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between px-4 md:px-8 py-4 bg-white/80 backdrop-blur-md border-b border-border/50 sticky top-0 z-40 shadow-sm">
        <button 
          onClick={() => navigate(-1)} 
          className="p-2 -ml-2 rounded-full hover:bg-surface-input transition-colors text-text-secondary"
        >
          <ArrowLeft size={22} />
        </button>
        <h1 className="font-heading font-bold text-text-primary text-lg">Detail Sertifikat</h1>
        <div className="w-10" />
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-8 pt-8">
        {/* Certificate Canvas */}
        <div className="bg-white rounded-[2rem] p-4 md:p-8 shadow-2xl shadow-black/5 animate-scale-in">
          
          <div className={`relative w-full aspect-[1.4] overflow-hidden flex flex-col items-center justify-center text-center px-8 py-12 md:px-20 ${
            isTech 
              ? 'bg-slate-900 border-4 border-indigo-500/30 rounded-[1.5rem] shadow-[inset_0_0_100px_rgba(79,70,229,0.15)]' 
              : 'bg-gradient-to-br from-orange-50/50 to-orange-100/30 border-4 border-accent/20 rounded-[2rem] shadow-[inset_0_0_100px_rgba(255,123,28,0.05)]'
          }`}>
            
            {/* Thematic Background Elements */}
            {isTech ? (
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
              </div>
            ) : (
              <div className="absolute inset-0 opacity-5 pointer-events-none overflow-hidden flex items-center justify-center">
                 <div className="w-[800px] h-[800px] border-[100px] border-accent rounded-full absolute" />
                 <div className="w-[1200px] h-[1200px] border-[100px] border-primary rounded-full absolute opacity-30" />
              </div>
            )}

            {/* Corner Borders for Tech */}
            {isTech && (
              <>
                <div className="absolute top-4 left-4 w-16 h-16 border-t-4 border-l-4 border-indigo-500" />
                <div className="absolute top-4 right-4 w-16 h-16 border-t-4 border-r-4 border-indigo-500" />
                <div className="absolute bottom-4 left-4 w-16 h-16 border-b-4 border-l-4 border-indigo-500" />
                <div className="absolute bottom-4 right-4 w-16 h-16 border-b-4 border-r-4 border-indigo-500" />
              </>
            )}

            <div className="relative z-10 flex flex-col items-center w-full">
              {/* Icon */}
              <div className={`w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-2xl mb-6 shadow-xl ${
                isTech ? 'bg-indigo-500/20 text-indigo-400' : 'bg-white text-accent'
              }`}>
                {isTech ? <Code2 size={40} strokeWidth={1.5} /> : <Palette size={40} strokeWidth={1.5} />}
              </div>

              <p className={`text-xs md:text-sm font-bold uppercase tracking-[0.2em] mb-4 ${
                isTech ? 'text-indigo-400' : 'text-accent'
              }`}>
                Certificate of Completion
              </p>
              
              <h2 className={`font-heading text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-8 ${
                isTech ? 'text-white' : 'text-slate-800'
              }`}>
                {course.title}
              </h2>
              
              <p className={`text-sm md:text-base font-medium mb-2 ${isTech ? 'text-slate-400' : 'text-text-secondary'}`}>
                Dengan bangga diberikan kepada
              </p>
              
              <p className={`font-heading text-2xl md:text-3xl font-bold mb-10 pb-2 border-b-2 inline-block px-8 ${
                isTech ? 'text-indigo-300 border-indigo-500/30' : 'text-primary border-primary/20'
              }`}>
                {user?.name || 'Siswa KataLearn'}
              </p>
              
              <div className="flex w-full justify-between items-end mt-auto px-4 md:px-12">
                <div className="text-left">
                  <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${isTech ? 'text-slate-500' : 'text-text-muted'}`}>Tanggal</p>
                  <p className={`font-semibold ${isTech ? 'text-slate-300' : 'text-text-primary'}`}>15 November 2025</p>
                </div>
                
                <div className="flex flex-col items-center">
                  <div className={`w-12 h-12 flex items-center justify-center opacity-20 mb-2 ${isTech ? 'text-indigo-300' : 'text-primary'}`}>
                    <BookOpen size={48} />
                  </div>
                  <h3 className={`font-heading font-black text-xl tracking-tighter ${isTech ? 'text-slate-700' : 'text-slate-200'}`}>KataLearn</h3>
                </div>

                <div className="text-right">
                  <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${isTech ? 'text-slate-500' : 'text-text-muted'}`}>Instruktur</p>
                  <p className={`font-semibold ${isTech ? 'text-slate-300' : 'text-text-primary'}`}>{course.instructorName}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Dock */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <button 
            onClick={handleShare}
            className="flex-1 flex items-center justify-center gap-2 py-4 bg-primary text-white font-bold rounded-2xl hover:bg-primary-dark transition-all shadow-lg shadow-primary/20 hover:-translate-y-1 active:translate-y-0"
          >
            <Share2 size={20} /> Bagikan Pencapaian
          </button>
          <button 
            onClick={handleDownload}
            disabled={isDownloading}
            className="flex-1 flex items-center justify-center gap-2 py-4 bg-white border-2 border-border text-text-primary font-bold rounded-2xl hover:border-primary hover:text-primary transition-all shadow-sm hover:-translate-y-1 active:translate-y-0 disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:border-border disabled:hover:text-text-primary"
          >
            {isDownloading ? (
              <>
                <Loader2 size={20} className="animate-spin text-primary" /> Menyiapkan PDF...
              </>
            ) : (
              <>
                <Download size={20} /> Unduh High-Res (PDF)
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CertificateViewer;
