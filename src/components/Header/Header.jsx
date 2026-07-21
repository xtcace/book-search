import styles from './Header.module.scss';

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Card Catalog · Google Books</p>
        <h1 className={styles.title}>Find your next read</h1>
        <p className={styles.subtitle}>
          Search the Google Books archive by title, author, or subject — pull a card,
          flip it open, and see what's inside.
        </p>
      </div>
    </header>
  );
}

export default Header;
