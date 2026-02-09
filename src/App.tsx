import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SearchProvider } from './contexts/SearchContext';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import SearchResultsPage from './pages/SearchResultsPage';
import AdvancedSearchPage from './pages/AdvancedSearchPage';
import BookDetailPage from './pages/BookDetailPage';

const App: React.FC = () => {
  return (
    <SearchProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-white dark:bg-neutral-950 flex flex-col">
          <Header />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/search" element={<SearchResultsPage />} />
              <Route path="/advanced-search" element={<AdvancedSearchPage />} />
              <Route path="/book/:id" element={<BookDetailPage />} />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </SearchProvider>
  );
};

export default App;
