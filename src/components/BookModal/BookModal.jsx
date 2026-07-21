import { useEffect } from 'react';
import styles from './BookModal.module.scss';

function BookModal({ book, onClose }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!book) return null;

  const {
    title,
    authors,
    description,
    imageLink,
    publishedDate,
    publisher,
    pageCount,
    categories,
    language,
    previewLink,
  } = book;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
          ✕
        </button>

        <div className={styles.content}>
          <div className={styles.cover}>
            {imageLink ? (
              <img src={imageLink} alt="" />
            ) : (
              <span className={styles.noCover}>No cover</span>
            )}
          </div>

          <div className={styles.details}>
            <h2 className={styles.title}>{title}</h2>
            <p className={styles.author}>{authors.join(', ')}</p>

            <dl className={styles.meta}>
              <div>
                <dt>Published</dt>
                <dd>{publishedDate}</dd>
              </div>
              <div>
                <dt>Publisher</dt>
                <dd>{publisher}</dd>
              </div>
              <div>
                <dt>Pages</dt>
                <dd>{pageCount ?? 'Unknown'}</dd>
              </div>
              <div>
                <dt>Language</dt>
                <dd>{language.toUpperCase()}</dd>
              </div>
              {categories.length > 0 && (
                <div>
                  <dt>Category</dt>
                  <dd>{categories.join(', ')}</dd>
                </div>
              )}
            </dl>

            <p className={styles.description}>{description}</p>

            {previewLink && (
              <a
                href={previewLink}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.previewLink}
              >
                View on Google Books ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookModal;
