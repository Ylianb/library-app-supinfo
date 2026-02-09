import React from 'react';
import { Link } from 'react-router-dom';
import { useSearch } from '../contexts/SearchContext';
import BookCard from '../components/BookCard';
import { LoadingSpinner, ErrorMessage, EmptyState } from '../components/Common';

const SearchResultsPage: React.FC = () => {
  const { searchResults, isLoading, error } = useSearch();

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-2">
          Search Results
        </h1>
        {!isLoading && !error && searchResults.length > 0 && (
          <p className="text-neutral-600 dark:text-neutral-400">
            Found {searchResults.length} {searchResults.length === 1 ? 'book' : 'books'}
          </p>
        )}
      </div>

      {isLoading && <LoadingSpinner />}
      {error && <ErrorMessage message={error} />}

      {!isLoading && !error && searchResults.length === 0 && (
        <EmptyState
          title="No results found"
          description="Try adjusting your search terms or using the advanced search"
          action={
            <Link
              to="/advanced-search"
              className="inline-flex items-center justify-center h-10 px-5 text-sm font-medium text-white bg-accent-600 hover:bg-accent-700 rounded-lg transition-colors"
            >
              Try advanced search
            </Link>
          }
        />
      )}

      {!isLoading && !error && searchResults.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {searchResults.map((book) => (
            <BookCard key={book.key} book={book} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResultsPage;
