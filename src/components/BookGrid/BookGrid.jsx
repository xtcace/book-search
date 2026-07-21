import BookCard from '../BookCard/BookCard';
import styles from './BookGrid.module.scss';

function BookGrid({ books, hasSearched, isLoading, onSelectBook }) {
  if (isLoading) {
    return <p className={styles.status}>Pulling cards from the archive…</p>;
  }

  if (hasSearched && books.length === 0) {
    return (
      <div className={styles.empty}>
        <p className={styles.emptyTitle}>No results for that search.</p>
        <p className={styles.emptyHint}>
          Try a different title, author, or a broader subject.
        </p>
      </div>
    );
  }

  if (!hasSearched) {
    return null;
  }

  return (
    <div className={styles.grid}>
      {books.map((book) => (
        <BookCard key={book.id} book={book} onSelect={onSelectBook} />
      ))}
    </div>
  );
}

export default BookGrid;
