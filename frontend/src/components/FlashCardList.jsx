import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FlashCard } from './FlashCard';

export const FlashCardList = ({ flashcards }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!flashcards || flashcards.length === 0) return null;

  const nextCard = () => {
    setCurrentIndex((prev) => (prev + 1) % flashcards.length);
  };

  const prevCard = () => {
    setCurrentIndex((prev) => (prev === 0 ? flashcards.length - 1 : prev - 1));
  };

  return (
    <div className="w-full flex flex-col items-center">
      <h3 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">Flashcards</h3>
      
      <div className="w-full flex justify-center mb-6">
        <FlashCard 
          key={currentIndex} // Force re-render on change
          question={flashcards[currentIndex].question} 
          answer={flashcards[currentIndex].answer} 
        />
      </div>

      <div className="flex items-center gap-6">
        <button 
          onClick={prevCard}
          className="p-3 rounded-full bg-white dark:bg-slate-800 shadow hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors border border-slate-200 dark:border-slate-700"
          aria-label="Previous card"
        >
          <ChevronLeft className="text-slate-600 dark:text-slate-300" />
        </button>
        
        <div className="font-medium text-slate-500 dark:text-slate-400">
          Card {currentIndex + 1} / {flashcards.length}
        </div>

        <button 
          onClick={nextCard}
          className="p-3 rounded-full bg-white dark:bg-slate-800 shadow hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors border border-slate-200 dark:border-slate-700"
          aria-label="Next card"
        >
          <ChevronRight className="text-slate-600 dark:text-slate-300" />
        </button>
      </div>
      
      {/* Progress bar */}
      <div className="w-full max-w-md h-2 bg-slate-200 dark:bg-slate-700 rounded-full mt-6 overflow-hidden">
        <div 
          className="h-full bg-primary-500 transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / flashcards.length) * 100}%` }}
        />
      </div>
    </div>
  );
};
