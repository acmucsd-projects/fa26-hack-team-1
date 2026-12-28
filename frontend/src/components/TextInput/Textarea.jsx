import styles from './TextInput.module.css';

export default function Textarea({
  id,
  rows = 4,
  invalid = false,
  className = '',
  ...rest
}) {
  const classes = [
    styles.control,
    styles.textarea,
    invalid ? styles.invalid : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <textarea
      id={id}
      rows={rows}
      className={classes}
      aria-invalid={invalid ? 'true' : undefined}
      aria-describedby={id ? `${id}-message` : undefined}
      {...rest}
    />
  );
}