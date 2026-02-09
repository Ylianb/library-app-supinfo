export interface Book {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  edition_count?: number;
  subject?: string[];
}

export interface BookDetail {
  key: string;
  title: string;
  description?: string | { value: string };
  covers?: number[];
  authors?: Array<{ author: { key: string } }>;
  subjects?: string[];
  publish_date?: string;
  publishers?: string[];
  isbn_13?: string[];
  number_of_pages?: number;
}

export interface SearchFilters {
  query: string;
  author?: string;
  title?: string;
  subject?: string;
  year?: string;
}
