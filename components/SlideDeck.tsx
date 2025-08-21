
import React from 'react';
import { Slide } from '../types';

interface SlideDeckProps {
  slides: Slide[];
}

const PresentationIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" />
  </svg>
);

export const SlideDeck: React.FC<SlideDeckProps> = ({ slides }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
      <div className="flex items-center gap-3 mb-4">
        <div className="bg-primary-100 dark:bg-primary-900/50 p-2 rounded-lg text-primary-600 dark:text-primary-300">
          <PresentationIcon />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Pitch Deck Outline</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {slides.map((slide, index) => (
          <div key={index} className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg border border-gray-200 dark:border-gray-600 flex flex-col">
            <div className="flex items-center mb-2">
              <span className="text-primary-500 dark:text-primary-400 font-bold text-sm mr-2">{index + 1}</span>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 truncate">{slide.title}</h3>
            </div>
            <ul className="list-disc list-inside space-y-1 pl-2">
              {slide.points.map((point, pIndex) => (
                <li key={pIndex} className="text-sm text-gray-600 dark:text-gray-400">{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};
