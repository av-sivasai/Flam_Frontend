import { Loader2 } from 'lucide-react';

export const Loader = () => {
  return (
    <div className="w-full py-16 flex flex-col items-center justify-center">
      <Loader2 className="w-12 h-12 text-primary-500 animate-spin mb-4" />
      <h3 className="text-xl font-medium text-slate-700 dark:text-slate-200">
        Generating your study materials...
      </h3>
      <p className="text-slate-500 dark:text-slate-400 mt-2 text-center max-w-md">
        This might take a few seconds as the AI reads your topic and crafts flashcards and a quiz.
      </p>
    </div>
  );
};

export const ErrorState = ({ message, onRetry }) => {
  return (
    <div className="w-full py-12 flex flex-col items-center justify-center bg-red-50 dark:bg-red-900/10 rounded-2xl border border-red-100 dark:border-red-900/50 p-8 text-center">
      <div className="w-16 h-16 bg-red-100 dark:bg-red-900/50 text-red-500 rounded-full flex items-center justify-center mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>
      <h3 className="text-xl font-bold text-red-800 dark:text-red-400 mb-2">Oops! Something went wrong</h3>
      <p className="text-red-600 dark:text-red-300 mb-6 max-w-md">
        {message || "We encountered an error while generating your study material. This could be due to malformed AI output or a network issue."}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="bg-red-100 hover:bg-red-200 text-red-700 dark:bg-red-900/50 dark:text-red-300 dark:hover:bg-red-800/50 px-6 py-2 rounded-lg font-medium transition-colors"
        >
          Try Again
        </button>
      )}
    </div>
  );
};

export const EmptyState = () => {
  return (
    <div className="w-full py-16 flex flex-col items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl">
      <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 text-slate-400 rounded-full flex items-center justify-center mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      </div>
      <h3 className="text-xl font-medium text-slate-700 dark:text-slate-300">No study material generated yet</h3>
      <p className="text-slate-500 dark:text-slate-400 mt-2 text-center">
        Enter a topic above and click Generate to start studying.
      </p>
    </div>
  );
};
