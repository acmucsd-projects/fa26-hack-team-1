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

  if (showPhoto) {
    return (
      <img
        className={`${className} ${styles.photo}`}
        src={src}
        alt={name}
        onError={() => setFailedSrc(src)}
      />
    )
  }

  return (
    <span
      className={`${className} ${styles.initials}`}
      role="img"
      aria-label={name}
    >
      {getInitials(name)}
    </span>
  )
}

export default Avatar