import React, { createContext, useContext, useState, useEffect } from 'react';
import { courses } from '../data/mockData';

interface CourseProgress {
  courseId: string;
  completedModules: string[];
  progress: number;
}

interface CourseProgressContextType {
  progressData: Record<string, CourseProgress>;
  markModuleCompleted: (courseId: string, moduleId: string) => void;
  getCourseProgress: (courseId: string) => number;
}

const CourseProgressContext = createContext<CourseProgressContextType | undefined>(undefined);

export const CourseProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progressData, setProgressData] = useState<Record<string, CourseProgress>>(() => {
    try {
      const saved = localStorage.getItem('course-progress');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to parse course progress', e);
    }
    return {};
  });

  useEffect(() => {
    localStorage.setItem('course-progress', JSON.stringify(progressData));
  }, [progressData]);

  const markModuleCompleted = (courseId: string, moduleId: string) => {
    setProgressData(prev => {
      const courseProgress = prev[courseId] || { courseId, completedModules: [], progress: 0 };
      
      if (!courseProgress.completedModules.includes(moduleId)) {
        const newCompleted = [...courseProgress.completedModules, moduleId];
        
        const course = courses.find(c => c.id === courseId);
        let total = 1;
        if (course) {
           const flat = course.curriculum.flatMap(ch => ch.modules);
           total = flat.length;
        }
        
        const newProgress = Math.round((newCompleted.length / total) * 100);
        return {
          ...prev,
          [courseId]: {
            ...courseProgress,
            completedModules: newCompleted,
            progress: newProgress > 100 ? 100 : newProgress
          }
        };
      }
      return prev;
    });
  };

  const getCourseProgress = (courseId: string) => {
    return progressData[courseId]?.progress || 0;
  };

  return (
    <CourseProgressContext.Provider value={{ progressData, markModuleCompleted, getCourseProgress }}>
      {children}
    </CourseProgressContext.Provider>
  );
};

export const useCourseProgress = () => {
  const context = useContext(CourseProgressContext);
  if (!context) throw new Error('useCourseProgress must be used within a CourseProgressProvider');
  return context;
};
