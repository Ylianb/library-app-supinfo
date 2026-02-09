import { useState, useEffect } from 'react';
import { BookDetail } from '../types';

export const useBookDetail = (bookId: string | undefined) => {
  const [book, setBook] = useState<BookDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!bookId) {
      setError('Invalid book ID');
      setIsLoading(false);
      return;
    }

    const fetchBook = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`https://openlibrary.org${bookId}.json`); // ✅ Parenthèses
        if (!response.ok) throw new Error('Book not found');
        const data = await response.json();
        setBook(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error loading book');
      } finally {
        setIsLoading(false);
      }
    };

    fetchBook();
  }, [bookId]);

  return { book, isLoading, error };
};

export const useRecentChanges = () => {
  const [changes, setChanges] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchChanges = async () => {
      try {
        const response = await fetch('https://openlibrary.org/recentchanges.json?limit=200&kind=update');
        
        if (response.ok) {
          const data = await response.json();
          
          // Accepter les /books/ ET les /works/
          const bookChanges = data
            .filter((item: any) => 
              item.changes && 
              item.changes.length > 0 && 
              item.changes[0].key &&
              (item.changes[0].key.startsWith('/works/') || 
               item.changes[0].key.startsWith('/books/'))
            )
            .slice(0, 10); // Prendre 20 pour avoir 8 valides
          
          console.log('🔍 Found', bookChanges.length, 'books/works');
          
          const detailedChanges = [];
          for (let i = 0; i < bookChanges.length && detailedChanges.length < 8; i++) {
            const item = bookChanges[i];
            try {
              const key = item.changes[0].key;
              console.log(`🔄 Fetching ${i + 1}/${bookChanges.length}:`, key);
              
              // Si c'est un /books/, on fetch pour trouver le work
              if (key.startsWith('/books/')) {
                const bookResponse = await fetch(`https://openlibrary.org${key}.json`);
                if (bookResponse.ok) {
                  const bookData = await bookResponse.json();
                  const workKey = bookData.works?.[0]?.key;
                  
                  if (workKey) {
                    // Maintenant fetch le work
                    await new Promise(resolve => setTimeout(resolve, 100));
                    const workResponse = await fetch(`https://openlibrary.org${workKey}.json`);
                    if (workResponse.ok) {
                      const workData = await workResponse.json();
                      if (workData.title) {
                        detailedChanges.push({
                          key: workKey,
                          timestamp: item.timestamp,
                          title: workData.title,
                          covers: workData.covers || bookData.covers,
                          author_name: workData.authors?.[0]?.author?.key?.split('/').pop()
                        });
                        console.log(`✅ Got: ${workData.title}`);
                      }
                    }
                  }
                }
              } else {
                // C'est déjà un /works/
                const workResponse = await fetch(`https://openlibrary.org${key}.json`);
                if (workResponse.ok) {
                  const workData = await workResponse.json();
                  if (workData.title) {
                    detailedChanges.push({
                      key: key,
                      timestamp: item.timestamp,
                      title: workData.title,
                      covers: workData.covers,
                      author_name: workData.authors?.[0]?.author?.key?.split('/').pop()
                    });
                    console.log(`✅ Got: ${workData.title}`);
                  }
                }
              }
              
              await new Promise(resolve => setTimeout(resolve, 400));
              
            } catch (err) {
              console.error(`❌ Error:`, err);
            }
          }
          
          console.log('✅ Total valid works:', detailedChanges.length);
          setChanges(detailedChanges);
        }
      } catch (err) {
        console.error('❌ Error:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchChanges();
  }, []);

  return { changes, isLoading };
};

export const useWikipedia = (searchTerm: string | undefined) => {
  const [wikiInfo, setWikiInfo] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!searchTerm) return;

    const fetchWikipedia = async () => {
      setIsLoading(true);
      try {
        const params = new URLSearchParams({
          action: 'query',
          format: 'json',
          prop: 'extracts|pageimages',
          exintro: 'true',
          explaintext: 'true',
          piprop: 'thumbnail',
          pithumbsize: '300',
          titles: searchTerm,
          origin: '*'
        });

        const response = await fetch(`https://en.wikipedia.org/w/api.php?${params.toString()}`); // ✅ Parenthèses
        if (!response.ok) return;

        const data = await response.json();
        const pages = data.query?.pages;
        if (!pages) return;

        const pageId = Object.keys(pages)[0];
        if (pageId === '-1') return;

        const page = pages[pageId];
        setWikiInfo({
          title: page.title,
          extract: page.extract || '',
          thumbnail: page.thumbnail,
          pageUrl: `https://en.wikipedia.org/wiki/${encodeURIComponent(page.title)}`
        });
      } catch (err) {
        console.error('Error fetching Wikipedia:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchWikipedia();
  }, [searchTerm]);

  return { wikiInfo, isLoading };
};