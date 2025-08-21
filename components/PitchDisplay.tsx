
import React from 'react';
import { PitchData } from '../types';
import { SectionCard } from './SectionCard';
import { SlideDeck } from './SlideDeck';

interface PitchDisplayProps {
  data: PitchData;
}

const TagIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5a2 2 0 012 2v5a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2z" /><path strokeLinecap="round" strokeLinejoin="round" d="M7 15h2v2H7v-2z" /><path strokeLinecap="round" strokeLinejoin="round" d="M10 12h5a2 2 0 012 2v5a2 2 0 01-2 2h-5a2 2 0 01-2-2v-5a2 2 0 012-2z" /></svg>
);

const RocketIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
);

const LightbulbIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
);

const UsersIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-3-5.197m0 0A6 6 0 013 21m0 0h6m6 0h6" /></svg>
);

const CashIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
);

export const PitchDisplay: React.FC<PitchDisplayProps> = ({ data }) => {
  return (
    <div className="space-y-8 animate-fade-in">
      <SectionCard title="Tagline" icon={<TagIcon />}>
        <p className="text-2xl italic font-semibold text-primary-600 dark:text-primary-400">"{data.tagline}"</p>
      </SectionCard>

      <SectionCard title="Elevator Pitch" icon={<RocketIcon />}>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{data.elevatorPitch}</p>
      </SectionCard>
      
      <SectionCard title="Value Proposition" icon={<LightbulbIcon />}>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{data.valueProposition}</p>
      </SectionCard>

      <SlideDeck slides={data.slideDeck} />

      <SectionCard title="Competitor Analysis" icon={<UsersIcon />}>
        <div className="space-y-4">
          {data.competitors.map((competitor, index) => (
            <div key={index} className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
              <h4 className="font-bold text-gray-800 dark:text-gray-200">{competitor.name}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">{competitor.description}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Potential Revenue Models" icon={<CashIcon />}>
        <div className="space-y-4">
          {data.revenueModels.map((model, index) => (
            <div key={index} className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
              <h4 className="font-bold text-gray-800 dark:text-gray-200">{model.name}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">{model.description}</p>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
};
