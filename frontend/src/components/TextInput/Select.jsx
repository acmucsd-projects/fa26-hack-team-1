import styles from './TextInput.module.css';

export default function Select({
  id,
  options = [],
  placeholder,
  invalid = false,
  className = '',
  value,
  defaultValue,
  ...rest
}) {
  const classes = [
    styles.control,
    styles.select,
    invalid ? styles.invalid : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const selectProps =
    value !== undefined
      ? { value }
      : { defaultValue: defaultValue ?? (placeholder ? '' : undefined) };

  return (
    <select
      id={id}
      className={classes}
      aria-invalid={invalid ? 'true' : undefined}
      aria-describedby={id ? `${id}-message` : undefined}
      {...selectProps}
      {...rest}
    >
      {placeholder && (
        <option value="" disabled hidden>
          {placeholder}
        </option>
      )}
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}