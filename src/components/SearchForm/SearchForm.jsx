import { useState } from 'react';
import styles from './SearchForm.module.scss';

function SearchForm({ onSearch, isLoading }) {
  const [query, setQuery] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    onSearch(trimmed);
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} role="search">
      <label htmlFor="book-search" className={styles.label}>
        Search the archive
      </label>
      <div className={styles.row}>
        <input
          id="book-search"
          type="text"
          className={styles.input}
          placeholder="Try “Dune”, “Toni Morrison”, or “stoicism”…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button type="submit" className={styles.button} disabled={isLoading}>
          {isLoading ? 'Searching…' : 'Search'}
        </button>
      </div>
    </form>
  );
}

export default SearchForm;
