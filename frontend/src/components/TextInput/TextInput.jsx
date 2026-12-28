import styles from './TextInput.module.css';

export default function TextInput({
  id,
  invalid = false,
  className = '',
  ...rest
}) {
  const classes = [
    styles.control,
    invalid ? styles.invalid : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <input
      id={id}
      className={classes}
      aria-invalid={invalid ? 'true' : undefined}
      aria-describedby={id ? `${id}-message` : undefined}
      {...rest}
    />
  );
}