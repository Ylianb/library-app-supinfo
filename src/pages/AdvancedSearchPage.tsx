import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSearch } from '../contexts/SearchContext';
import { SearchFilters } from '../types';

const AdvancedSearchPage: React.FC = () => {
  const navigate = useNavigate();
  const { performSearch } = useSearch();

  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    author: '',
    title: '',
    subject: '',
    year: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const hasFilters = Object.values(filters).some(v => v.trim());
    if (!hasFilters) {
      alert('Please enter at least one search criterion');
      return;
    }
    await performSearch(filters);
    navigate('/search');
  };

  const handleReset = () => {
    setFilters({ query: '', author: '', title: '', subject: '', year: '' });
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-2">
            Advanced Search
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Use multiple filters to find exactly what you're looking for
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-6 sm:p-8 space-y-6">
          {/* General Query */}
          <div>
            <label htmlFor="query" className="block text-sm font-medium text-neutral-900 dark:text-white mb-2">
              General search
            </label>
            <input
              type="text"
              id="query"
              name="query"
              value={filters.query}
              onChange={handleChange}
              placeholder="Keywords..."
              className="w-full h-10 px-4 text-sm bg-white dark:bg-neutral-950 border border-neutral-300 dark:border-neutral-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 dark:focus:ring-accent-400 transition-colors"
            />
          </div>

          {/* Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-neutral-900 dark:text-white mb-2">
              Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={filters.title}
              onChange={handleChange}
              placeholder="e.g., The Great Gatsby"
              className="w-full h-10 px-4 text-sm bg-white dark:bg-neutral-950 border border-neutral-300 dark:border-neutral-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 dark:focus:ring-accent-400 transition-colors"
            />
          </div>

          {/* Author */}
          <div>
            <label htmlFor="author" className="block text-sm font-medium text-neutral-900 dark:text-white mb-2">
              Author
            </label>
            <input
              type="text"
              id="author"
              name="author"
              value={filters.author}
              onChange={handleChange}
              placeholder="e.g., F. Scott Fitzgerald"
              className="w-full h-10 px-4 text-sm bg-white dark:bg-neutral-950 border border-neutral-300 dark:border-neutral-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 dark:focus:ring-accent-400 transition-colors"
            />
          </div>

          {/* Subject & Year */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-neutral-900 dark:text-white mb-2">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={filters.subject}
                onChange={handleChange}
                placeholder="e.g., Fiction"
                className="w-full h-10 px-4 text-sm bg-white dark:bg-neutral-950 border border-neutral-300 dark:border-neutral-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 dark:focus:ring-accent-400 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="year" className="block text-sm font-medium text-neutral-900 dark:text-white mb-2">
                Year
              </label>
              <input
                type="text"
                id="year"
                name="year"
                value={filters.year}
                onChange={handleChange}
                placeholder="e.g., 1925"
                pattern="[0-9]*"
                className="w-full h-10 px-4 text-sm bg-white dark:bg-neutral-950 border border-neutral-300 dark:border-neutral-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 dark:focus:ring-accent-400 transition-colors"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col-reverse sm:flex-row gap-3 pt-4">
            <button
              type="button"
              onClick={handleReset}
              className="flex-1 h-10 px-4 text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white border border-neutral-300 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-600 rounded-lg transition-colors"
            >
              Reset
            </button>
            <button
              type="submit"
              className="flex-1 h-10 px-4 text-sm font-medium text-white bg-accent-600 hover:bg-accent-700 rounded-lg transition-colors shadow-sm"
            >
              Search
            </button>
          </div>
        </form>

        {/* Tips */}
        <div className="mt-8 p-6 bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 rounded-xl">
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-white mb-3">
            Search tips
          </h3>
          <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
            <li>• Combine multiple filters for more precise results</li>
            <li>• Partial matches work for titles and authors</li>
            <li>• Year can be approximate</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdvancedSearchPage;
