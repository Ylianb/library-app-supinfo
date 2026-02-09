import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSearch } from '../contexts/SearchContext';
import { useRecentChanges } from '../hooks/useLibrary';

const HomePage: React.FC = () => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { performSearch } = useSearch();
  const { changes, isLoading: changesLoading } = useRecentChanges();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    await performSearch({ query });
    navigate('/search');
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 dark:text-white tracking-tight mb-6">
              Discover your next
              <span className="text-accent-600 dark:text-accent-400"> great read</span>
            </h1>
            <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 mb-10 leading-relaxed">
              Search through millions of books from Open Library.
              Find exactly what you're looking for.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8">
              <div className="relative">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by title, author, or keyword..."
                  className="w-full h-14 pl-12 pr-4 text-base bg-white dark:bg-neutral-900 border-2 border-neutral-200 dark:border-neutral-800 rounded-xl focus:outline-none focus:border-accent-500 dark:focus:border-accent-400 transition-colors shadow-sm"
                />
              </div>
            </form>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={handleSearch}
                disabled={!query.trim()}
                className="inline-flex items-center justify-center h-11 px-6 text-sm font-medium text-white bg-accent-600 hover:bg-accent-700 disabled:bg-neutral-300 disabled:cursor-not-allowed rounded-lg transition-colors shadow-sm"
              >
                Search now
              </button>
              <Link
                to="/advanced-search"
                className="inline-flex items-center justify-center h-11 px-6 text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white border border-neutral-300 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-600 rounded-lg transition-colors"
              >
                Advanced search
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-neutral-200 dark:border-neutral-800 py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-4">
              Everything you need
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400">
              Powerful search features to help you find the perfect book
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent-100 dark:bg-accent-900/20 mb-4">
                <svg className="w-6 h-6 text-accent-600 dark:text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                Quick Search
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Find books instantly with our fast and accurate search
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent-100 dark:bg-accent-900/20 mb-4">
                <svg className="w-6 h-6 text-accent-600 dark:text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                Advanced Filters
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Refine your search by author, year, subject, and more
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent-100 dark:bg-accent-900/20 mb-4">
                <svg className="w-6 h-6 text-accent-600 dark:text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                Detailed Info
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Get comprehensive details about every book
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Changes Section */}
      <section className="border-t border-neutral-200 dark:border-neutral-800 py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-4">
              Recently added
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400">
              Latest books added to the library
            </p>
          </div>

          {changesLoading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-2 border-neutral-200 border-t-accent-600" />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
              {changes
                .filter(change => change.key)
                .map((change, index) => {
                  const coverUrl = change.covers?.[0] 
                    ? `https://covers.openlibrary.org/b/id/${change.covers[0]}-M.jpg`
                    : null;
                  
                  return (
                    <Link
                      key={`${change.key}-${index}`}
                      to={`/book/${change.key.split('/').pop()}`}
                      className="block bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-hidden hover:border-accent-500 hover:shadow-md transition-all"
                    >
                      {/* Cover */}
                      <div className="aspect-[3/4] bg-neutral-100 dark:bg-neutral-800 relative">
                        {coverUrl ? (
                          <img 
                            src={coverUrl} 
                            alt={change.title}
                            className="w-full h-full object-cover"
                            onError={(e) => (e.currentTarget.style.display = 'none')}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <svg className="w-12 h-12 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                          </div>
                        )}
                      </div>
                      
                      {/* Info */}
                      <div className="p-4">
                        <div className="flex items-start gap-2 mb-2">
                          <span className="px-2 py-1 text-xs font-medium bg-accent-100 dark:bg-accent-900/20 text-accent-700 dark:text-accent-400 rounded">
                            New
                          </span>
                          <span className="text-xs text-neutral-400 ml-auto">
                            {new Date(change.timestamp).toLocaleDateString()}
                          </span>
                        </div>
                        <h3 className="text-sm font-semibold text-neutral-900 dark:text-white line-clamp-2">
                          {change.title}
                        </h3>
                        {change.author_name && (
                          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                            {change.author_name}
                          </p>
                        )}
                      </div>
                    </Link>
                  );
                })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default HomePage;