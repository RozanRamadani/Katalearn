import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star } from 'lucide-react';
import type { Course } from '../../types';
import { formatCurrency } from '../../utils/format';

interface CourseCardProps {
  course: Course;
  compact?: boolean;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, compact = false }) => {
  const navigate = useNavigate();

  return (
    <div
      id={`course-card-${course.id}`}
      className="bg-surface-card rounded-xl overflow-hidden shadow-sm card-hover cursor-pointer animate-fade-in h-full flex flex-col"
      onClick={() => navigate(`/student/kursus/${course.id}`)}
    >
      <div className={`relative overflow-hidden ${compact ? 'h-28 md:h-32' : 'h-32 md:h-40 lg:h-44'}`}>
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        {course.discount && (
          <span className="absolute top-2 left-2 bg-accent text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
            -{course.discount}%
          </span>
        )}
      </div>
      <div className="p-3 flex-1 flex flex-col">
        <h3 className="font-heading font-semibold text-text-primary leading-tight text-sm line-clamp-2">
          {course.title}
        </h3>
        <p className="text-xs text-text-secondary mt-1">{course.instructorName}</p>
        <div className="flex items-center gap-1 mt-1.5">
          <Star size={14} className="text-warning fill-warning" />
          <span className="text-xs font-medium text-text-primary">{course.rating}</span>
          <span className="text-xs text-text-muted">({course.reviewCount.toLocaleString()})</span>
        </div>
        <div className="mt-auto pt-1.5">
          <p className="text-accent font-bold text-sm">{formatCurrency(course.price)}</p>
          {course.originalPrice && (
            <p className="text-xs text-text-muted line-through">{formatCurrency(course.originalPrice)}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
