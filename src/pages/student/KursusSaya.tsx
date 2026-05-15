import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { enrolledCourses } from '../../data/mockData';

const KursusSaya: React.FC = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState<'ongoing' | 'done'>('ongoing');

  const ongoing = enrolledCourses.filter((c) => (c.progress || 0) < 100);
  const completed = enrolledCourses.filter((c) => (c.progress || 0) >= 100);
  const displayCourses = tab === 'ongoing' ? ongoing : completed;

  return (
    <div className="pb-20 lg:pb-8 page-enter">
      <div className="px-5 md:px-8 lg:px-6 pt-12 lg:pt-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="font-heading text-2xl md:text-3xl font-bold text-text-primary">Kursus Saya</h1>
          <button className="text-sm font-medium text-accent">Filter</button>
        </div>

        <div className="flex border-b border-border mb-5 max-w-md">
          <button onClick={() => setTab('ongoing')}
            className={`flex-1 pb-3 text-sm font-medium border-b-2 transition-colors ${tab === 'ongoing' ? 'text-primary border-primary' : 'text-text-muted border-transparent'}`}>
            Berlangsung
          </button>
          <button onClick={() => setTab('done')}
            className={`flex-1 pb-3 text-sm font-medium border-b-2 transition-colors ${tab === 'done' ? 'text-primary border-primary' : 'text-text-muted border-transparent'}`}>
            Selesai
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayCourses.map((course, index) => (
            <div key={course.id}
              className="bg-surface-card rounded-xl p-4 shadow-sm animate-fade-in cursor-pointer card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => navigate(`/student/materi/${course.id}`)}>
              <div className="flex gap-3">
                <img src={course.thumbnail} alt={course.title} className="w-20 md:w-24 h-16 md:h-20 rounded-lg object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm text-text-primary leading-tight">{course.title}</h3>
                  <p className="text-xs text-text-muted mt-0.5">{course.instructorName}</p>
                </div>
              </div>
              <div className="mt-3">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-accent font-medium">Progress</span>
                  <span className="font-semibold">{course.progress}%</span>
                </div>
                <div className="w-full h-1.5 bg-surface-input rounded-full overflow-hidden">
                  <div className="h-full bg-accent rounded-full progress-bar" style={{ width: `${course.progress}%` }} />
                </div>
                <p className="text-[11px] text-text-muted mt-1.5">Terakhir ditonton {course.lastAccessed}</p>
              </div>
              <button className="text-accent text-sm font-semibold mt-2 flex items-center gap-1 hover:underline">Lanjutkan →</button>
            </div>
          ))}
        </div>

        {displayCourses.length === 0 && (
          <div className="text-center py-16">
            <p className="text-text-muted text-sm">{tab === 'ongoing' ? 'Belum ada kursus yang sedang berlangsung' : 'Belum ada kursus yang selesai'}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default KursusSaya;
