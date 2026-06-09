import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { quizQuestions, courses } from '../../data/mockData';

const QuizPage: React.FC = () => {
  const navigate = useNavigate();
  const { courseId, moduleId } = useParams();
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [finished, setFinished] = useState(false);

  const total = quizQuestions.length;
  const correct = Object.entries(answers).filter(([i, a]) => quizQuestions[Number(i)].correctAnswer === a).length;
  const score = Math.round((correct / total) * 100);

  const course = courses.find(c => c.id === courseId);
  const flatModules = course?.curriculum.flatMap(ch => ch.modules) || [];
  const currentIdx = flatModules.findIndex(m => m.id === moduleId);
  const nextModule = flatModules[currentIdx + 1];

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
    else setFinished(true);
  };

  if (!started) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-8 page-enter">
        <div className="max-w-md text-center animate-fade-in">
          <div className="w-20 h-20 md:w-24 md:h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-3xl md:text-4xl">📝</span>
          </div>
          <h1 className="font-heading text-2xl md:text-3xl font-bold text-text-primary">Quiz: Pengenalan</h1>
          <p className="text-text-secondary text-sm md:text-base mt-2">{total} Pertanyaan • Pilihan Ganda</p>
          <button onClick={() => setStarted(true)} className="w-full max-w-xs py-4 bg-accent text-white font-semibold rounded-xl mt-8 shadow-lg shadow-accent/30 hover:bg-accent-dark active:scale-[0.98] transition-all">Mulai Quiz</button>
        </div>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-8 page-enter">
        <div className="max-w-md text-center animate-fade-in">
          <div className="w-24 h-24 md:w-28 md:h-28 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl md:text-5xl font-bold text-success">{score}%</span>
          </div>
          <h1 className="font-heading text-2xl md:text-3xl font-bold text-text-primary">Quiz Selesai!</h1>
          <p className="text-text-secondary text-sm md:text-base mt-2">{correct} dari {total} jawaban benar</p>
          <button onClick={handleNextModule} className="w-full max-w-xs py-4 bg-primary text-white font-semibold rounded-xl mt-8 hover:bg-primary-dark active:scale-[0.98] transition-all">
            {nextModule ? 'Modul Selanjutnya' : 'Selesaikan Kursus'}
          </button>
        </div>
      </div>
    );
  }

  const q = quizQuestions[current];

  return (
    <div className="min-h-screen bg-surface page-enter">
      <div className="flex items-center justify-between px-4 md:px-8 py-3 bg-white border-b border-border/30 max-w-3xl mx-auto">
        <button onClick={() => navigate(-1)} className="p-1"><ArrowLeft size={22} /></button>
        <h1 className="font-heading font-semibold text-base">Quiz</h1>
        <span className="text-sm text-text-muted">{current + 1}/{total}</span>
      </div>

      <div className="max-w-3xl mx-auto px-5 md:px-8 pt-6">
        <div className="w-full h-2 bg-surface-input rounded-full overflow-hidden mb-6">
          <div className="h-full bg-accent rounded-full progress-bar" style={{ width: `${((current + 1) / total) * 100}%` }} />
        </div>

        <div className="bg-white rounded-xl p-5 md:p-8 shadow-sm">
          <h2 className="font-heading text-lg md:text-xl font-bold text-text-primary">{q.question}</h2>
          <div className="flex flex-col gap-3 mt-5">
            {q.options.map((opt, i) => (
              <button key={i} onClick={() => handleAnswer(i)}
                className={`p-4 rounded-xl border-2 text-left text-sm md:text-base transition-all ${answers[current] === i ? 'border-primary bg-primary/5 font-medium' : 'border-border bg-white hover:border-primary/40'}`}>
                {opt}
              </button>
            ))}
          </div>
          <button onClick={handleNext} disabled={answers[current] === undefined}
            className="w-full py-4 bg-primary text-white font-semibold rounded-xl mt-6 disabled:opacity-40 hover:bg-primary-dark active:scale-[0.98] transition-all">
            {current < total - 1 ? 'Selanjutnya' : 'Selesai'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuizPage;
