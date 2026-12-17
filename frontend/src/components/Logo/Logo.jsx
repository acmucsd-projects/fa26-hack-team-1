import styles from './Logo.module.css'

const SIZES = ['sm', 'md']

function Logo({ size = 'md', className = '', ...rest }) {
  const safeSize = SIZES.includes(size) ? size : 'md'

  return (
    <span
      className={`${styles.logo} ${styles[safeSize]} ${className}`.trim()}
      {...rest}
    >
      <svg className={styles.mark} viewBox="0 0 183 135" aria-hidden="true">
        <circle cx="60.5" cy="67.5" r="60.5" fill="var(--color-gold)" />
        <circle
          cx="115"
          cy="67.5"
          r="59.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="17"
        />
      </svg>
      StudyBud
    </span>
  )
}

export default Logo