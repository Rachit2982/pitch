
import React from 'react';

const Feature: React.FC<{ icon: string; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 text-3xl">{icon}</div>
        <div>
            <h4 className="font-semibold text-lg text-gray-800 dark:text-gray-200">{title}</h4>
            <p className="text-gray-500 dark:text-gray-400">{description}</p>
        </div>
    </div>
);

export const WelcomeMessage: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
      <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-gray-100 mb-2">Ready to Build Your Pitch?</h2>
      <p className="text-center text-gray-600 dark:text-gray-300 mb-8">
        Just type your business idea into the box above and let our AI do the heavy lifting. You'll get a comprehensive pitch toolkit in moments.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Feature 
          icon="💡"
          title="Elevator Pitch"
          description="A compelling, concise pitch to grab attention."
        />
        <Feature 
          icon="📋"
          title="Slide Deck Outline"
          description="A structured 12-slide outline for your presentation."
        />
        <Feature 
          icon="🎯"
          title="Competitor Analysis"
          description="Identify key players and your unique advantages."
        />
        <Feature 
          icon="💰"
          title="Revenue Models"
          description="Explore viable ways to monetize your idea."
        />
      </div>
    </div>
  );
};
