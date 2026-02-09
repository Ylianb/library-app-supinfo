import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useBookDetail, useWikipedia } from '../hooks/useLibrary';
import { LoadingSpinner, ErrorMessage } from '../components/Common';

const BookDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const bookKey = id ? `/works/${id}` : undefined;
  const { book, isLoading, error } = useBookDetail(bookKey);

  const wikiSearchTerm = useMemo(() => book?.title, [book?.title]);
  const { wikiInfo, isLoading: wikiLoading } = useWikipedia(wikiSearchTerm);

  if (isLoading) return <div className="container mx-auto px-4 py-8"><LoadingSpinner /></div>;
  if (error || !book) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <ErrorMessage message={error || 'Book not found'} />
        <div className="mt-6">
          <Link to="/" className="inline-flex items-center text-sm text-accent-600 dark:text-accent-400 hover:text-accent-700 dark:hover:text-accent-300">
            ← Back to home
          </Link>
        </div>
      </div>
    );
  }

  const coverUrl = book.covers?.[0] ? `https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg` : null;
  const openLibraryDescription = typeof book.description === 'string' ? book.description : book.description?.value || '';

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-5xl mx-auto">
        {/* Back Link */}
        <Link to="/search" className="inline-flex items-center text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white mb-8 transition-colors">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to results
        </Link>

        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-8 p-6 sm:p-8">
            {/* Cover - Wikipedia en priorité */}
            <div>
              {(wikiInfo?.thumbnail?.source || coverUrl) ? (
                <img
                  src={wikiInfo?.thumbnail?.source || coverUrl}
                  alt={book.title}
                  className="w-full rounded-lg shadow-lg"
                  onError={(e) => {
                    if (coverUrl && e.currentTarget.src !== coverUrl) {
                      e.currentTarget.src = coverUrl;
                    } else {
                      e.currentTarget.style.display = 'none';
                    }
                  }}
                />
              ) : (
                <div className="w-full aspect-[3/4] bg-neutral-100 dark:bg-neutral-800 rounded-lg flex items-center justify-center">
                  <svg className="w-16 h-16 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
              )}
            </div>

            {/* Info */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4 leading-tight">
                  {book.title}
                </h1>
                {book.authors && book.authors.length > 0 && (
                  <p className="text-lg text-neutral-600 dark:text-neutral-400">
                    {book.authors[0].author.key.split('/').pop()}
                  </p>
                )}
              </div>

              <div className="space-y-3">
                {book.publish_date && (
                  <div className="flex items-start gap-3 text-sm">
                    <span className="w-32 font-medium text-neutral-500 dark:text-neutral-400 flex-shrink-0">Published</span>
                    <span className="text-neutral-900 dark:text-white">{book.publish_date}</span>
                  </div>
                )}
                {book.publishers && book.publishers.length > 0 && (
                  <div className="flex items-start gap-3 text-sm">
                    <span className="w-32 font-medium text-neutral-500 dark:text-neutral-400 flex-shrink-0">Publisher</span>
                    <span className="text-neutral-900 dark:text-white">{book.publishers[0]}</span>
                  </div>
                )}
                {book.number_of_pages && (
                  <div className="flex items-start gap-3 text-sm">
                    <span className="w-32 font-medium text-neutral-500 dark:text-neutral-400 flex-shrink-0">Pages</span>
                    <span className="text-neutral-900 dark:text-white">{book.number_of_pages}</span>
                  </div>
                )}
                {book.isbn_13 && book.isbn_13.length > 0 && (
                  <div className="flex items-start gap-3 text-sm">
                    <span className="w-32 font-medium text-neutral-500 dark:text-neutral-400 flex-shrink-0">ISBN-13</span>
                    <span className="text-neutral-900 dark:text-white font-mono">{book.isbn_13[0]}</span>
                  </div>
                )}
              </div>

              {book.subjects && book.subjects.length > 0 && (
                <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
                  <h3 className="text-sm font-semibold text-neutral-900 dark:text-white mb-3">Subjects</h3>
                  <div className="flex flex-wrap gap-2">
                    {book.subjects.slice(0, 8).map((subject, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-full"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Description - Wikipedia en priorité */}
          {/* Description - Wikipedia en priorité */}
          <div className="px-6 sm:px-8 pb-6 sm:pb-8 border-t border-neutral-200 dark:border-neutral-800 pt-6">
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
              Description
              {wikiInfo && (
                <span className="ml-2 text-xs font-normal text-neutral-500">
                  (from Wikipedia)
                </span>
              )}
            </h2>

            {wikiLoading && !openLibraryDescription && <LoadingSpinner />}

            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed whitespace-pre-wrap mb-4">
              {wikiInfo?.extract || openLibraryDescription || 'No description available'}
            </p>

            {wikiInfo?.pageUrl && (
              <a
                href={wikiInfo.pageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-accent-600 dark:text-accent-400 hover:text-accent-700 dark:hover:text-accent-300"
              >
                <span>Read more on Wikipedia</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetailPage;