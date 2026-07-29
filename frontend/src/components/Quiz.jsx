import { useState } from 'react';
import { QuizQuestion } from './QuizQuestion';
import { RefreshCcw } from 'lucide-react';

export const Quiz = ({ quizData }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [wrongAnswers, setWrongAnswers] = useState([]);

  if (!quizData || quizData.length === 0) return null;

  const handleAnswer = (isCorrect) => {
    if (isCorrect) {
      setScore(score + 1);
    } else {
      setWrongAnswers([...wrongAnswers, quizData[currentIndex]]);
    }

    if (currentIndex < quizData.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handleRetryAll = () => {
    setCurrentIndex(0);
    setScore(0);
    setIsFinished(false);
    setWrongAnswers([]);
  };

  if (isFinished) {
    return (
      <div className="w-full max-w-2xl mx-auto bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-8 text-center">
        <h3 className="text-3xl font-bold mb-4 text-slate-800 dark:text-white">Quiz Completed!</h3>
        <p className="text-5xl font-extrabold text-primary-600 dark:text-primary-400 mb-8">
          {score} / {quizData.length}
        </p>
        
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={handleRetryAll}
            className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-xl font-medium transition-all"
          >
            <RefreshCcw size={18} />
            Retry Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center">
      <h3 className="text-2xl font-bold mb-2 text-slate-800 dark:text-white">Knowledge Check</h3>
      <p className="text-slate-500 dark:text-slate-400 mb-6">
        Question {currentIndex + 1} of {quizData.length}
      </p>
      
      <div className="w-full mb-6">
        {/* Progress bar */}
        <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary-500 transition-all duration-300"
            style={{ width: `${((currentIndex) / quizData.length) * 100}%` }}
          />
        </div>
      </div>

      <QuizQuestion
        key={currentIndex}
        question={quizData[currentIndex].question}
        options={quizData[currentIndex].options}
        correctIndex={quizData[currentIndex].correctIndex}
        onAnswer={handleAnswer}
      />
    </div>
  );
};
