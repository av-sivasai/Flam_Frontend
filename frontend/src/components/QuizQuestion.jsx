import { useState } from 'react';

export const QuizQuestion = ({ question, options, correctIndex, onAnswer }) => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const handleSelect = (index) => {
    if (selectedIndex !== null) return; // Prevent multiple selections
    setSelectedIndex(index);
    setTimeout(() => {
      onAnswer(index === correctIndex);
      setSelectedIndex(null);
    }, 1500); // Wait 1.5s before moving to next question
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-8">
      <h4 className="text-xl font-semibold mb-6 text-slate-800 dark:text-slate-100">{question}</h4>
      
      <div className="space-y-3">
        {options.map((option, index) => {
          let buttonClass = "w-full text-left p-4 rounded-xl border transition-all ";
          
          if (selectedIndex === null) {
            buttonClass += "border-slate-200 dark:border-slate-600 hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200";
          } else if (index === correctIndex) {
            buttonClass += "border-green-500 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300";
          } else if (index === selectedIndex) {
            buttonClass += "border-red-500 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300";
          } else {
            buttonClass += "border-slate-200 dark:border-slate-600 opacity-50 text-slate-500 dark:text-slate-400";
          }

          return (
            <button
              key={index}
              onClick={() => handleSelect(index)}
              disabled={selectedIndex !== null}
              className={buttonClass}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
};
