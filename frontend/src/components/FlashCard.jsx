import { useState } from 'react';
import { motion } from 'framer-motion';

export const FlashCard = ({ question, answer }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="w-full max-w-md mx-auto aspect-[4/3] perspective-1000 cursor-pointer"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="relative w-full h-full preserve-3d"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
      >
        {/* Front */}
        <div className="absolute w-full h-full backface-hidden bg-white dark:bg-slate-800 rounded-2xl shadow-md border border-slate-200 dark:border-slate-700 p-8 flex flex-col justify-center items-center text-center">
          <p className="text-sm font-medium text-primary-600 mb-4 uppercase tracking-wider">Question</p>
          <p className="text-xl font-semibold text-slate-800 dark:text-slate-100">{question}</p>
          <p className="absolute bottom-4 text-xs text-slate-400">Click to flip</p>
        </div>
        
        {/* Back */}
        <div 
          className="absolute w-full h-full backface-hidden bg-gradient-to-br from-primary-50 to-indigo-50 dark:from-slate-800 dark:to-slate-700 rounded-2xl shadow-md border border-primary-100 dark:border-slate-600 p-8 flex flex-col justify-center items-center text-center"
          style={{ transform: 'rotateY(180deg)' }}
        >
          <p className="text-sm font-medium text-primary-600 dark:text-primary-400 mb-4 uppercase tracking-wider">Answer</p>
          <p className="text-xl text-slate-800 dark:text-slate-100">{answer}</p>
        </div>
      </motion.div>
    </div>
  );
};
