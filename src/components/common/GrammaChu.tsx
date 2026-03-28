import React from 'react';
import { motion } from 'motion/react';

interface GrammaChuProps {
  reaction?: 'happy' | 'thinking' | 'excited' | 'celebrating';
}

const GrammaChu: React.FC<GrammaChuProps> = ({ reaction = 'happy' }) => {
  return (
    <div className="relative w-48 h-48 flex items-center justify-center">
      {/* Body */}
      <motion.div 
        animate={{ 
          scaleY: [1, 1.05, 1],
          y: [0, -5, 0]
        }}
        transition={{ duration: 2, repeat: Infinity }}
        className="w-40 h-40 bg-[#FFCC70] rounded-full relative shadow-xl border-4 border-white"
      >
        {/* Ears */}
        <div className="absolute -top-4 -left-2 w-12 h-16 bg-[#FFCC70] rounded-full rotate-[-15deg] border-4 border-white" />
        <div className="absolute -top-4 -right-2 w-12 h-16 bg-[#FFCC70] rounded-full rotate-[15deg] border-4 border-white" />
        
        {/* Cheeks */}
        <div className="absolute top-20 left-4 w-8 h-8 bg-orange-300/50 rounded-full blur-sm" />
        <div className="absolute top-20 right-4 w-8 h-8 bg-orange-300/50 rounded-full blur-sm" />

        {/* Eyes */}
        <div className="absolute top-14 left-10 flex gap-12">
          <motion.div 
            animate={reaction === 'happy' ? { scaleY: [1, 0.1, 1] } : {}}
            transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 3 }}
            className="w-4 h-4 bg-teal-900 rounded-full" 
          />
          <motion.div 
            animate={reaction === 'happy' ? { scaleY: [1, 0.1, 1] } : {}}
            transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 3 }}
            className="w-4 h-4 bg-teal-900 rounded-full" 
          />
        </div>

        {/* Mouth */}
        <motion.div 
          animate={reaction === 'happy' ? { scale: [1, 1.1, 1] } : {}}
          className="absolute top-24 left-1/2 -translate-x-1/2 w-8 h-4 border-b-4 border-teal-900 rounded-full" 
        />
      </motion.div>

      {/* Shadow */}
      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-32 h-4 bg-stone-200 rounded-full blur-md" />
    </div>
  );
};

export default GrammaChu;
// ← REFACTORED 2026
