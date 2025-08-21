
import React from 'react';

const LogoIcon: React.FC = () => (
    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-700 border border-gray-300 dark:border-gray-600">
        <span className="font-bold text-sm text-gray-700 dark:text-gray-300">RS</span>
    </div>
);

const SunIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const MoonIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>
);


interface HeaderProps {
    theme: 'light' | 'dark';
    toggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ theme, toggleTheme }) => {
  return (
    <header className="relative text-center py-10 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
       <div className="absolute top-1/2 -translate-y-1/2 right-6 flex items-center gap-4">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 dark:focus:ring-offset-gray-800 transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'light' ? <MoonIcon /> : <SunIcon />}
        </button>
        <div className="flex items-center gap-3">
            <LogoIcon />
            <span className="hidden sm:inline font-semibold text-gray-700 dark:text-gray-200">
              Rachit Saxena
            </span>
        </div>
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white px-12 sm:px-24">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-700">
          AI Business Pitch Generator
        </span>
      </h1>
      <p className="mt-3 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto px-4">
        Turn your startup ideas into investor-ready pitches in seconds.
      </p>
    </header>
  );
};
