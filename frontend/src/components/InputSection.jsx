import { useState } from 'react';
import { Send } from 'lucide-react';

export const InputSection = ({ onGenerate, loading }) => {
  const [topic, setTopic] = useState('');
  const maxLength = 500;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (topic.trim() && !loading) {
      onGenerate(topic.trim());
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
      <h2 className="text-2xl font-bold mb-2 text-slate-900 dark:text-white">What do you want to study?</h2>
      <p className="text-slate-500 dark:text-slate-400 mb-6">
        Enter a topic or paste your notes, and we'll generate flashcards and a quiz for you.
      </p>
      
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <textarea
            value={topic}
            onChange={(e) => setTopic(e.target.value.slice(0, maxLength))}
            placeholder="e.g. React hooks, photosynthesis, World War II..."
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-4 min-h-[120px] resize-y focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all dark:text-white placeholder:text-slate-400"
            disabled={loading}
          />
          <div className="absolute bottom-3 right-3 text-xs text-slate-400">
            {topic.length}/{maxLength}
          </div>
        </div>
        
        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            disabled={loading || !topic.trim()}
            className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:hover:bg-primary-600 text-white px-6 py-3 rounded-xl font-medium transition-all transform active:scale-95"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Send size={18} />
                Generate Study Material
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
