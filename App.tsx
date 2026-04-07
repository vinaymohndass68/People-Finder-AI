
import React, { useState, useCallback } from 'react';
import { findPeople } from './services/geminiService';
import type { Person } from './types';
import { PersonCard } from './components/PersonCard';
import { Loader } from './components/Loader';

const App: React.FC = () => {
  const [name, setName] = useState('');
  const [place, setPlace] = useState('');
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [results, setResults] = useState<Person[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name && !place && !additionalInfo) {
      setError("Please provide at least one search criterion.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setResults([]);
    setHasSearched(true);

    try {
      const people = await findPeople(name, place, additionalInfo);
      setResults(people);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [name, place, additionalInfo]);

  const renderContent = () => {
    if (isLoading) {
      return <Loader />;
    }
    if (error) {
      return <div className="text-center text-red-400 bg-red-900/50 p-4 rounded-lg">{error}</div>;
    }
    if (!hasSearched) {
        return (
             <div className="text-center text-gray-400 flex flex-col items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-500 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 21h4v-9h5V7l-7-7-7 7v5h5v9zM5 14h14" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21a9 9 0 110-18 9 9 0 010 18zm0-5a4 4 0 100-8 4 4 0 000 8z" />
                </svg>
                <p>Enter details above and start your search.</p>
            </div>
        )
    }
    if (results.length > 0) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((person, index) => (
            <PersonCard key={index} person={person} />
          ))}
        </div>
      );
    }
    if (hasSearched && results.length === 0) {
      return (
        <div className="text-center text-gray-400 flex flex-col items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-500 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p>No results found. Try adjusting your search criteria.</p>
        </div>
        );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <div className="container mx-auto p-4 sm:p-6 lg:p-8">
        <header className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
            People Finder AI
          </h1>
          <p className="mt-2 text-lg text-gray-400">Find anyone, anywhere with the power of AI.</p>
        </header>

        <main>
          <div className="max-w-3xl mx-auto bg-gray-800/50 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-2xl shadow-purple-500/10 border border-gray-700">
            <form onSubmit={handleSubmit}>
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Name (or partial name)</label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-600 rounded-md py-2 px-4 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all"
                    placeholder="e.g., John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="place" className="block text-sm font-medium text-gray-300 mb-2">Place (City, State, Country)</label>
                  <input
                    type="text"
                    id="place"
                    value={place}
                    onChange={(e) => setPlace(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-600 rounded-md py-2 px-4 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all"
                    placeholder="e.g., London, UK"
                  />
                </div>
                <div>
                  <label htmlFor="additionalInfo" className="block text-sm font-medium text-gray-300 mb-2">Additional Information</label>
                  <textarea
                    id="additionalInfo"
                    rows={4}
                    value={additionalInfo}
                    onChange={(e) => setAdditionalInfo(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-600 rounded-md py-2 px-4 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all"
                    placeholder="e.g., Father's name is Robert, works as a software engineer..."
                  />
                </div>
              </div>
              <div className="mt-8">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex justify-center items-center bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600 text-white font-bold py-3 px-4 rounded-md disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
                >
                  {isLoading ? 'Searching...' : 'Find People'}
                </button>
              </div>
            </form>
          </div>

          <div className="mt-12 max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
