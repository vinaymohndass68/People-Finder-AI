
import React from 'react';
import type { Person } from '../types';

interface PersonCardProps {
  person: Person;
}

export const PersonCard: React.FC<PersonCardProps> = ({ person }) => {
  return (
    <div className="bg-gray-800/70 border border-gray-700 rounded-lg p-6 flex flex-col h-full transform transition-all duration-300 hover:scale-105 hover:border-purple-500/50 shadow-lg hover:shadow-purple-500/20">
      <div className="flex-grow">
        <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-cyan-300">{person.name}</h3>
        <p className="text-sm text-gray-400 mt-1 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            {person.location}
        </p>
        <p className="mt-4 text-gray-300">{person.description}</p>
      </div>
      <div className="mt-4 pt-4 border-t border-gray-700">
        <p className="text-sm text-gray-400">
          <span className="font-semibold text-gray-300">Known For:</span> {person.knownFor}
        </p>
      </div>
    </div>
  );
};
