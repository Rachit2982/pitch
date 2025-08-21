
import React, { useState, useCallback, useEffect } from 'react';
import { PitchData } from './types';
import { generatePitch } from './services/geminiService';
import { IdeaInputForm } from './components/IdeaInputForm';
import { PitchDisplay } from './components/PitchDisplay';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { Header } from './components/Header';
import { WelcomeMessage } from './components/WelcomeMessage';

const App: React.FC = () => {
  const [idea, setIdea] = useState<string>('');
  const [pitchData, setPitchData] = useState<PitchData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    const storedTheme = window.localStorage.getItem('theme');
    if (storedTheme === 'dark' || storedTheme === 'light') {
        return storedTheme;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const handleGeneratePitch = useCallback(async () => {
    if (!idea.trim()) {
      setError("Please enter your startup idea before generating.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setPitchData(null);

    try {
      const result = await generatePitch(idea);
      setPitchData(result);
    } catch (err) {
      console.error(err);
      setError("An error occurred while generating the pitch. Please check your API key and try again.");
    } finally {
      setIsLoading(false);
    }
  }, [idea]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300">
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <IdeaInputForm
          idea={idea}
          setIdea={setIdea}
          onSubmit={handleGeneratePitch}
          isLoading={isLoading}
        />
        <div className="mt-8">
          {isLoading && <LoadingSpinner />}
          {error && <ErrorMessage message={error} />}
          {pitchData && <PitchDisplay data={pitchData} />}
          {!isLoading && !pitchData && !error && <WelcomeMessage />}
        </div>
      </main>
      <footer className="text-center py-6 text-gray-500 dark:text-gray-400 text-sm">
        <p>Transforming ideas into investments</p>
      </footer>
    </div>
  );
};

export default App;