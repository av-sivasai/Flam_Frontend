import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { InputSection } from './components/InputSection';
import { FlashCardList } from './components/FlashCardList';
import { Quiz } from './components/Quiz';
import { Loader, ErrorState, EmptyState } from './components/StateComponents';
import { useGenerateContent } from './hooks/useGenerateContent';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  const { generate, loading, error, data, reset, setData } = useGenerateContent();

  const [activeTab, setActiveTab] = useState('flashcards'); // 'flashcards' | 'quiz'

  // Load from local storage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('studyAssistantData');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        if (parsed.flashcards && parsed.quiz) {
          setData(parsed);
        }
      } catch (e) {
        console.error('Failed to parse saved data');
      }
    }
  }, [setData]);

  // Save to local storage on data change
  useEffect(() => {
    if (data) {
      localStorage.setItem('studyAssistantData', JSON.stringify(data));
    }
  }, [data]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const handleGenerate = (topic) => {
    generate(topic);
    setActiveTab('flashcards'); // Reset to flashcards tab on new generation
  };

  const handleRetry = () => {
    reset();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <Navbar darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} />

      <main className="flex-grow w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Master Any Topic with <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-indigo-600 dark:from-primary-400 dark:to-indigo-400">AI</span>
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Transform your notes or subjects into interactive flashcards and quizzes instantly. Supercharge your learning experience.
          </p>
        </div>

        <InputSection onGenerate={handleGenerate} loading={loading} />

        <div className="mt-12 w-full max-w-4xl mx-auto">
          {loading && <Loader />}
          
          {error && !loading && <ErrorState message={error} onRetry={handleRetry} />}
          
          {!loading && !error && !data && <EmptyState />}

          {!loading && !error && data && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Tabs */}
              <div className="flex justify-center mb-8 bg-white dark:bg-slate-800 p-1 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 w-full max-w-sm mx-auto">
                <button
                  onClick={() => setActiveTab('flashcards')}
                  className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${activeTab === 'flashcards' ? 'bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
                >
                  Flashcards
                </button>
                <button
                  onClick={() => setActiveTab('quiz')}
                  className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${activeTab === 'quiz' ? 'bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
                >
                  Quiz
                </button>
              </div>

              {/* Content */}
              <div className="w-full">
                {activeTab === 'flashcards' && <FlashCardList flashcards={data.flashcards} />}
                {activeTab === 'quiz' && <Quiz quizData={data.quiz} />}
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="w-full border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md py-6 mt-auto">
        <div className="max-w-6xl mx-auto px-4 text-center text-slate-500 dark:text-slate-400 text-sm">
          Built with React 19, Vite, and Tailwind CSS. Powered by AI.
        </div>
      </footer>
    </div>
  );
}

export default App;
