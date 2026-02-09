import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Book, SearchFilters } from '../types';

interface SearchContextType {
  searchResults: Book[];
  isLoading: boolean;
  error: string | null;
  performSearch: (filters: SearchFilters) => Promise<void>;
  clearSearch: () => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) throw new Error('useSearch must be used within SearchProvider');
  return context;
};

export const SearchProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [searchResults, setSearchResults] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const performSearch = useCallback(async (filters: SearchFilters) => {
    if (!filters.query && !filters.author && !filters.title) {
      setError('Please enter at least one search criterion');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();
      if (filters.query) params.append('q', filters.query);
      if (filters.author) params.append('author', filters.author);
      if (filters.title) params.append('title', filters.title);
      if (filters.subject) params.append('subject', filters.subject);
      if (filters.year) params.append('first_publish_year', filters.year);
      params.append('limit', '20');

      const response = await fetch(`https://openlibrary.org/search.json?${params.toString()}`);
      if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

      const data = await response.json();
      setSearchResults(data.docs || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setSearchResults([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearSearch = useCallback(() => {
    setSearchResults([]);
    setError(null);
  }, []);

  return (
    <SearchContext.Provider value={{ searchResults, isLoading, error, performSearch, clearSearch }}>
      {children}
    </SearchContext.Provider>
  );
};
