import { spineColorFor } from '../../utils/spineColor';
import styles from './BookCard.module.scss';

function BookCard({ book, onSelect }) {
  const { id, title, authors, description, imageLink } = book;
  const spineColor = spineColorFor(id);

  return (
    <button
      type="button"
      className={styles.card}
      style={{ '--spine-color': spineColor }}
      onClick={() => onSelect(book)}
      aria-haspopup="dialog"
    >
      <span className={styles.spine} aria-hidden="true" />
      <span className={styles.cover}>
        {imageLink ? (
          <img src={imageLink} alt="" loading="lazy" />
        ) : (
          <span className={styles.noCover}>No cover</span>
        )}
      </span>
      <span className={styles.body}>
        <span className={styles.title}>{title}</span>
        <span className={styles.author}>{authors.join(', ')}</span>
        <span className={styles.description}>{description}</span>
      </span>
    </button>
  );
}

export default BookCard;
