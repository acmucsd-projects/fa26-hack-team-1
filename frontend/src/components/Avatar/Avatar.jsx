import { useState } from 'react'
import { getInitials } from '../../utils/getInitials'
import styles from './Avatar.module.css'

const SIZES = ['sm', 'md', 'lg', 'xl']

function Avatar({ name = '', src, size = 'md' }) {
  // Remember which src failed so a new src gets a fresh attempt.
  const [failedSrc, setFailedSrc] = useState(null)

  const safeSize = SIZES.includes(size) ? size : 'md'
  const showPhoto = Boolean(src) && src !== failedSrc
  const className = `${styles.avatar} ${styles[safeSize]}`
  const initials = getInitials(name)
  // No initials means no usable name (missing, null or only spaces).
  const label = initials ? name : 'User'

  if (showPhoto) {
    return (
      <img
        className={`${className} ${styles.photo}`}
        src={src}
        alt={label}
        onError={() => setFailedSrc(src)}
      />
    )
  }

  return (
    <span
      className={`${className} ${styles.initials}`}
      role="img"
      aria-label={label}
    >
      {initials || (
        <svg className={styles.blankIcon} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="9" r="4.5" />
          <path d="M3 24c0-5 4-8.5 9-8.5s9 3.5 9 8.5z" />
        </svg>
      )}
    </span>
  )
}

export default Avatar