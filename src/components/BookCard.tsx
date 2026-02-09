import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { Book } from '../types';

const BookCard: React.FC<{ book: Book }> = memo(({ book }) => {
  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : null;

  const bookId = book.key.split('/').pop();

  return (
    <Link
      to={`/book/${bookId}`}
      className="group block bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden hover:shadow-lg hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-200"
    >
      <div className="aspect-[3/4] bg-neutral-100 dark:bg-neutral-800 relative overflow-hidden">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={book.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => (e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"%3E%3Cpath stroke="%23a3a3a3" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/%3E%3C/svg%3E')}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <svg className="w-12 h-12 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-neutral-900 dark:text-white text-sm leading-tight line-clamp-2 group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors mb-2">
          {book.title}
        </h3>

        {book.author_name && book.author_name.length > 0 && (
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-3">
            {book.author_name[0]}
          </p>
        )}

        <div className="flex items-center gap-2 text-xs">
          {book.first_publish_year && (
            <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 rounded-md">
              {book.first_publish_year}
            </span>
          )}
          {book.edition_count && (
            <span className="text-neutral-400">
              {book.edition_count} ed.
            </span>
          )}
        </div>
      </div>
    </Link>
  );
});

BookCard.displayName = 'BookCard';
export default BookCard;
