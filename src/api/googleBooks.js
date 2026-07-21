const BASE_URL = 'https://www.googleapis.com/books/v1/volumes';

/**
 * Searches the Google Books API for a given query string.
 * @param {string} query - the user's search term
 * @returns {Promise<Array>} normalised array of book objects
 */
export async function searchBooks(query) {
  const url = `${BASE_URL}?q=${encodeURIComponent(query)}&maxResults=24`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Google Books API request failed (${response.status})`);
  }

  const data = await response.json();

  if (!data.items) {
    return [];
  }

  return data.items.map(normaliseBook);
}

/**
 * Flattens a raw Google Books API item into the shape our components expect.
 * Keeps every consumer of book data free of optional-chaining sprawl.
 */
function normaliseBook(item) {
  const info = item.volumeInfo || {};
  const imageLinks = info.imageLinks || {};

  return {
    id: item.id,
    title: info.title || 'Untitled',
    authors: info.authors || ['Unknown author'],
    description: info.description || 'No description available for this title.',
    imageLink: imageLinks.thumbnail || imageLinks.smallThumbnail || null,
    publishedDate: info.publishedDate || 'Unknown',
    publisher: info.publisher || 'Unknown publisher',
    pageCount: info.pageCount || null,
    categories: info.categories || [],
    language: info.language || 'Unknown',
    previewLink: info.previewLink || null,
  };
}
