import { useState } from 'react';
import Header from './components/Header/Header';
import SearchForm from './components/SearchForm/SearchForm';
import BookGrid from './components/BookGrid/BookGrid';
import BookModal from './components/BookModal/BookModal';
import { searchBooks } from './api/googleBooks';
import styles from './App.module.scss';

function App() {
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState(null);
  const [selectedBook, setSelectedBook] = useState(null);

  async function handleSearch(query) {
    setIsLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const results = await searchBooks(query);
      setBooks(results);
    } catch (err) {
      setError('Something went wrong reaching the archive. Try again in a moment.');
      setBooks([]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className={styles.app}>
      <Header />
      <SearchForm onSearch={handleSearch} isLoading={isLoading} />

      {error && <p className={styles.error}>{error}</p>}

      <BookGrid
        books={books}
        hasSearched={hasSearched}
        isLoading={isLoading}
        onSelectBook={setSelectedBook}
      />

      {selectedBook && (
        <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
      )}
    </div>
  );
}

export default App;
