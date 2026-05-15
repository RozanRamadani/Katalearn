import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Info, AlertTriangle } from 'lucide-react';
import { notifications } from '../../data/mockData';

const iconMap = { success: CheckCircle, info: Info, warning: AlertTriangle };
const colorMap = { success: 'text-success bg-success/10', info: 'text-primary bg-primary/10', warning: 'text-warning bg-warning/10' };

const Notifikasi: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-surface pb-20 lg:pb-8 page-enter">
      <div className="flex items-center justify-between px-4 md:px-8 py-3 bg-white border-b border-border/30 max-w-3xl mx-auto">
        <button onClick={() => navigate(-1)} className="p-1"><ArrowLeft size={22} /></button>
        <h1 className="font-heading font-semibold text-base">Notifikasi</h1>
        <div className="w-8" />
      </div>
      <div className="max-w-3xl mx-auto flex flex-col gap-2 px-5 md:px-8 pt-5">
        {notifications.map((n, i) => {
          const Icon = iconMap[n.type];
          return (
            <div key={n.id} className={`bg-white rounded-xl p-4 shadow-sm flex gap-3 animate-fade-in ${!n.read ? 'border-l-4 border-primary' : ''}`} style={{ animationDelay: `${i * 0.05}s` }}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${colorMap[n.type]}`}>
                <Icon size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm">{n.title}</h3>
                <p className="text-xs text-text-muted mt-0.5 line-clamp-2">{n.message}</p>
                <p className="text-[10px] text-text-muted mt-1">{n.date}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Notifikasi;
