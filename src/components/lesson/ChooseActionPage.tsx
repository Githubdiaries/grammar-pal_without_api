import React from 'react';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import { LESSON_CHARACTERS } from '../../constants/lessonCharacters';

interface ChooseActionPageProps {
  lessonId: string;
  onWatchVideo: () => void;
  onStartQuiz: () => void;
  onStartPractice: () => void;
  onBack: () => void;
}

const ChooseActionPage: React.FC<ChooseActionPageProps> = ({ 
  lessonId, 
  onWatchVideo, 
  onStartQuiz, 
  onStartPractice, 
  onBack 
}) => {
  const lessonChar = LESSON_CHARACTERS[lessonId] || LESSON_CHARACTERS.nouns;
  
  return (
    <div className="max-w-4xl w-full text-center relative">
      <div className="flex items-center justify-center gap-8 mb-12 relative">
        {/* Left Character - Lesson Specific */}
        <motion.img 
          initial={{ x: -30, opacity: 0, rotate: -10 }}
          animate={{ x: 0, opacity: 1, rotate: 0 }}
          src={lessonChar.sprite} 
          alt={lessonChar.name} 
          className="w-40 h-40 object-contain drop-shadow-xl"
          referrerPolicy="no-referrer"
        />
        
        <div className="text-left">
          <h1 className="text-5xl font-serif italic mb-2">Choose Your Path {lessonChar.emoji}</h1>
          <p className="text-lg text-muted font-medium">Are you ready to test your skills, or would you like to practice first?</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <button 
          onClick={onStartPractice}
          className="p-10 bg-white rounded-[40px] shadow-xl border-2 transition-all group text-left btn-plushy"
          style={{ borderColor: `${lessonChar.color}40` }}
        >
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform" style={{ backgroundColor: `${lessonChar.color}20` }}>
            <div className="text-3xl">{lessonChar.emoji}</div>
          </div>
          <h3 className="text-2xl font-serif italic mb-2">Let's Practice</h3>
          <p className="text-sm text-muted font-medium">
            {lessonId === 'prepositions' ? 'Drag and drop simulation!' : 'Mini-challenge review!'}
          </p>
        </button>

        <button 
          onClick={onStartQuiz}
          className="p-10 bg-white rounded-[40px] shadow-xl border border-stone-50 hover:border-green/20 transition-all group text-left btn-plushy"
        >
          <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-100 transition-colors">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-green-700">
              <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
              <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
              <line x1="6" y1="1" x2="6" y2="4" className="opacity-40" />
              <line x1="10" y1="1" x2="10" y2="4" className="opacity-40" />
              <line x1="14" y1="1" x2="14" y2="4" className="opacity-40" />
            </svg>
          </div>
          <h3 className="text-2xl font-serif italic mb-2">Quiz Time</h3>
          <p className="text-sm text-muted font-medium">Jump straight into the test!</p>
        </button>

        <button 
          onClick={onWatchVideo}
          className="p-10 bg-white rounded-[40px] shadow-xl border border-stone-50 hover:border-primary/20 transition-all group text-left btn-plushy"
        >
          <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors">
            <Play size={32} className="text-primary" />
          </div>
          <h3 className="text-2xl font-serif italic mb-2">Watch Videos</h3>
          <p className="text-sm text-muted font-medium">See visual explanations.</p>
        </button>
      </div>
    </div>
  );
};

export default ChooseActionPage;
