import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, Download, BookOpen } from 'lucide-react';

const Sertifikat: React.FC = () => {
  const navigate = useNavigate();

  const cert = { id: 'cert1', courseTitle: 'Web Development Fundamentals', studentName: 'Liam Gallagher', instructorName: 'Budi Santoso', completionDate: '15 November 2025' };

  return (
    <div className="min-h-screen bg-surface pb-20 lg:pb-8 page-enter">
      <div className="flex items-center justify-between px-4 md:px-8 py-3 bg-white border-b border-border/30 max-w-3xl mx-auto">
        <button onClick={() => navigate(-1)} className="p-1"><ArrowLeft size={22} /></button>
        <h1 className="font-heading font-semibold text-base">Sertifikat</h1>
        <div className="w-8" />
      </div>

      <div className="max-w-3xl mx-auto px-5 md:px-8 pt-6">
        <div className="bg-white rounded-xl p-6 md:p-10 shadow-sm border-2 border-accent/20 text-center animate-fade-in">
          <div className="flex justify-center mb-4 md:mb-6">
            <BookOpen size={36} className="text-primary md:w-12 md:h-12" />
          </div>
          <p className="text-xs md:text-sm text-accent font-semibold uppercase tracking-wider">Sertifikat Kelulusan</p>
          <h2 className="font-heading text-xl md:text-2xl lg:text-3xl font-bold text-text-primary mt-2">{cert.courseTitle}</h2>
          <p className="text-sm md:text-base text-text-secondary mt-4">Diberikan kepada</p>
          <p className="font-heading text-lg md:text-xl font-bold text-primary mt-1">{cert.studentName}</p>
          <p className="text-sm md:text-base text-text-secondary mt-4">Instruktur: <span className="font-medium">{cert.instructorName}</span></p>
          <p className="text-xs md:text-sm text-text-muted mt-4">{cert.completionDate}</p>
        </div>

        <div className="flex gap-3 mt-5">
          <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition-colors">
            <Share2 size={18} /> Bagikan
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 py-3 border-2 border-primary text-primary font-semibold rounded-xl hover:bg-primary/5 transition-colors">
            <Download size={18} /> Unduh
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sertifikat;
