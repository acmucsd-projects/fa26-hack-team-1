import styles from './FormField.module.css';

export default function FormField({ id, label, optional, hint, error, children }) {
  const message = error || hint;

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {optional && <span className={styles.optional}> (optional)</span>}
      </label>

      {children}

      {message && (
        <p
          id={`${id}-message`}
          className={`${styles.message} ${error ? styles.error : styles.hint}`}
        >
          {message}
        </p>
      )}
    </div>
  );
}