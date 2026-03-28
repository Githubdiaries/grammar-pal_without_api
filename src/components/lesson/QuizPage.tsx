import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  ArrowRight, 
  Play, 
  ChevronLeft, 
  Circle 
} from 'lucide-react';
import { useQuiz } from '../../hooks/useQuiz';
import GrammaChu from '../common/GrammaChu';
import AshMascot from '../common/AshMascot';
import { QUIZ_DATA, SIMPLER_QUIZ_DATA } from '../../constants/quizData';

interface QuizPageProps {
  lessonId: string;
  isSimpler?: boolean;
  onComplete: (score: number) => void;
  onNextModule?: () => void;
  onBack?: () => void;
}

const QuizPage: React.FC<QuizPageProps> = ({ 
  lessonId, 
  isSimpler = false, 
  onComplete, 
  onNextModule, 
  onBack 
}) => {
  const questions = isSimpler ? SIMPLER_QUIZ_DATA[lessonId] || [] : QUIZ_DATA[lessonId] || [];
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);

  const {
    currentQuestion,
    currentIdx,
    selectedAnswer,
    score,
    showResult,
    matches,
    handleMatch,
    handleNext,
    setSelectedAnswer
  } = useQuiz(questions, onComplete);

  const isMatchComplete = currentQuestion?.type === 'match' && 
    currentQuestion.pairs && 
    Object.keys(matches).length === currentQuestion.pairs.length;

  if (showResult) {
    const percentage = (score / questions.length) * 100;
    const threshold = isSimpler ? 75 : 70;
    const passed = percentage >= threshold;
    const canJumpToNext = isSimpler && percentage >= 50;

    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white p-10 rounded-[40px] shadow-xl border border-stone-50 text-center"
      >
        <GrammaChu reaction={passed ? 'victory' : 'confused'} />
        <h2 className="text-4xl font-serif italic mb-2">{isSimpler ? "Practice Quiz" : "Quiz Complete!"}</h2>
        <div className="my-8">
          <div className={`text-6xl font-black mb-2 ${passed ? 'text-green-600' : 'text-primary'}`}>{Math.round(percentage)}%</div>
          <p className="text-muted font-medium">You got {score} out of {questions.length} correct!</p>
        </div>
        
        <div className="mb-10">
          <AshMascot 
            type={passed ? 'success' : 'warning'} 
            message={passed 
              ? "Great job! You've mastered this concept. Ready for the next challenge?" 
              : "Don't give up! Every Master was once a beginner. Let's try a different approach."} 
          />
        </div>

        <div className="space-y-3">
          {passed ? (
            <>
              <button 
                onClick={() => onComplete(percentage)}
                className="w-full bg-ink text-white font-bold py-5 rounded-2xl hover:bg-stone-800 transition-all flex items-center justify-center gap-3 btn-plushy"
              >
                Return to Main Quiz
                <CheckCircle2 size={18} />
              </button>
              {onNextModule && (
                <button 
                  onClick={onNextModule}
                  className="w-full bg-ink text-white font-bold py-5 rounded-2xl hover:bg-stone-800 transition-all flex items-center justify-center gap-3 btn-plushy"
                >
                  Jump to Next Module
                  <ArrowRight size={18} />
                </button>
              )}
            </>
          ) : (
            <>
              <button 
                onClick={() => onComplete(percentage)}
                className={`w-full ${isSimpler ? 'bg-ink hover:bg-stone-800' : 'bg-primary hover:bg-blue-600'} text-white font-bold py-5 rounded-2xl transition-all flex items-center justify-center gap-3 btn-plushy`}
              >
                {isSimpler ? "Return to Main Quiz" : "Try Simpler Quiz"}
                <ArrowRight size={18} />
              </button>
              {canJumpToNext && onNextModule && (
                <button 
                  onClick={onNextModule}
                  className="w-full bg-ink text-white font-bold py-5 rounded-2xl hover:bg-stone-800 transition-all flex items-center justify-center gap-3 btn-plushy"
                >
                  Jump to Next Module
                  <ArrowRight size={18} />
                </button>
              )}
              {!isSimpler && (
                <button 
                  onClick={() => onComplete(-1)}
                  className="w-full bg-stone-100 text-ink font-bold py-5 rounded-2xl hover:bg-stone-200 transition-all flex items-center justify-center gap-3"
                >
                  Watch Videos Instead
                  <Play size={18} />
                </button>
              )}
            </>
          )}
        </div>
      </motion.div>
    );
  }

  if (!currentQuestion) return null;

  return (
    <div className="max-w-2xl w-full">
      <div className="mb-8 flex justify-between items-end">
        <div className="flex items-center gap-4">
          {onBack && (
            <button 
              onClick={onBack}
              className="p-3 bg-white rounded-2xl shadow-sm border border-stone-100 text-ink hover:bg-stone-50 transition-all active:scale-95"
            >
              <ChevronLeft size={20} />
            </button>
          )}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">
              {isSimpler ? "Practice Question" : "Question"} {currentIdx + 1} of {questions.length}
            </p>
            <h2 className="text-3xl font-serif italic">
              {currentQuestion.type === 'match' ? 'Match the Following' : 
               currentQuestion.type === 'true-false' ? 'True or False?' :
               currentQuestion.type === 'fill-in-blank' ? 'Fill in the Blank' :
               isSimpler ? "Let's Practice!" : "Test your knowledge"}
            </h2>
          </div>
        </div>
        <div className="w-32 h-2 bg-stone-100 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <motion.div 
        key={currentQuestion.id}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-white p-10 rounded-[40px] shadow-xl border border-stone-50"
      >
        <h3 className="text-2xl font-medium text-ink mb-10 leading-snug">
          {currentQuestion.text}
        </h3>

        {currentQuestion.type === 'match' ? (
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-3">
              {currentQuestion.pairs?.map((p) => (
                <button
                  key={p.left}
                  onClick={() => setSelectedLeft(p.left)}
                  className={`w-full p-4 rounded-xl text-left font-bold border-2 transition-all ${
                    selectedLeft === p.left ? 'border-primary bg-primary/5' : 
                    matches[p.left] ? 'border-green-500 bg-green-50 opacity-50' : 'border-stone-100'
                  }`}
                  disabled={!!matches[p.left]}
                >
                  {p.left}
                </button>
              ))}
            </div>
            <div className="space-y-3">
              {currentQuestion.pairs?.map((p) => (
                <button
                  key={p.right}
                  onClick={() => selectedLeft && handleMatch(selectedLeft, p.right)}
                  className={`w-full p-4 rounded-xl text-left font-bold border-2 transition-all ${
                    Object.values(matches).includes(p.right) ? 'border-green-500 bg-green-50 opacity-50' : 
                    selectedLeft ? 'border-primary/50 hover:border-primary' : 'border-stone-100 cursor-not-allowed'
                  }`}
                  disabled={Object.values(matches).includes(p.right)}
                >
                  {p.right}
                </button>
              ))}
            </div>
            <div className="col-span-2 mt-6 p-4 bg-stone-50 rounded-2xl border border-stone-100">
              <p className="text-xs font-bold uppercase tracking-widest text-muted mb-2">Current Matches:</p>
              <div className="flex flex-wrap gap-2">
                {Object.entries(matches).map(([l, r]) => (
                  <span key={l} className="px-3 py-1 bg-white border border-stone-200 rounded-full text-xs font-medium">
                    {l} → {r}
                  </span>
                ))}
                {Object.keys(matches).length === 0 && <span className="text-xs text-stone-400 italic">No matches yet...</span>}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {currentQuestion.options.map((option) => (
              <button
                key={option}
                onClick={() => setSelectedAnswer(option)}
                className={`w-full p-6 rounded-2xl text-left font-bold transition-all border-2 flex items-center justify-between group btn-plushy ${
                  selectedAnswer === option 
                    ? 'bg-primary/5 border-primary text-primary' 
                    : 'bg-white border-stone-100 text-stone-600 hover:border-stone-300'
                }`}
              >
                <span>{option}</span>
                {selectedAnswer === option ? <CheckCircle2 size={20} /> : <Circle size={20} className="text-stone-200 group-hover:text-stone-300" />}
              </button>
            ))}
          </div>
        )}

        <button
          disabled={currentQuestion.type === 'match' ? !isMatchComplete : !selectedAnswer}
          onClick={handleNext}
          className={`w-full mt-10 py-5 rounded-2xl font-bold transition-all flex items-center justify-center gap-3 btn-plushy ${
            (currentQuestion.type === 'match' ? isMatchComplete : selectedAnswer)
              ? 'bg-ink text-white hover:bg-stone-800 shadow-lg' 
              : 'bg-stone-100 text-stone-400 cursor-not-allowed'
          }`}
        >
          {currentIdx === questions.length - 1 ? "Submit" : "Next"}
          <ArrowRight size={18} />
        </button>
      </motion.div>
    </div>
  );
};

export default QuizPage;
