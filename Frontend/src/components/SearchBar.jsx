import React, { useState } from 'react';
import { Search, X } from 'lucide-react';

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');
  const [suggestions] = useState([
    'Nature',
    'Mountains',
    'Ocean',
    'Forest',
    'Sunset',
    'Technology',
    'Architecture',
    'Animals',
    'City',
    'People',
  ]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  const handleSuggestion = (suggestion) => {
    onSearch(suggestion);
    setQuery('');
  };

  const handleClear = () => {
    setQuery('');
  };

  return (
    <div className='sticky top-0 z-40 bg-gradient-to-b from-dark-900/95 to-dark-900/80 backdrop-blur-md border-b border-dark-700/50 py-6'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Search Form */}
        <form onSubmit={handleSearch} className='mb-6'>
          <div className='relative flex items-center'>
            <Search className='absolute left-4 w-5 h-5 text-primary-500' />
            <input
              type='text'
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='Search for images... (e.g., nature, mountains, technology)'
              className='w-full pl-12 pr-12 py-3 md:py-4 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all duration-300'
            />
            {query && (
              <button
                type='button'
                onClick={handleClear}
                className='absolute right-4 p-1 hover:bg-dark-700 rounded-lg transition-colors duration-300'
              >
                <X className='w-5 h-5 text-gray-400 hover:text-white' />
              </button>
            )}
          </div>
        </form>

        {/* Search Suggestions */}
        <div className='flex flex-wrap gap-2'>
          <span className='text-sm text-gray-400 mr-2 self-center'>Popular:</span>
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => handleSuggestion(suggestion)}
              className='px-4 py-2 text-sm bg-dark-800 hover:bg-primary-500/20 text-gray-300 hover:text-primary-400 border border-dark-700 hover:border-primary-500/50 rounded-full transition-all duration-300 transform hover:scale-105'
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SearchBar;
