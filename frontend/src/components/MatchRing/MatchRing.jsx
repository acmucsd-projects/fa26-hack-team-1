import { normalizePercent, getMatchLevel, LEVEL_TEXT } from '../../utils/matchLevel'
import styles from './MatchRing.module.css'

const SIZES = ['sm', 'md']
const RADIUS = 45
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

function MatchRing({ percent, size = 'md', className = '', ...rest }) {
  const safeSize = SIZES.includes(size) ? size : 'md'
  const value = normalizePercent(percent)
  const level = getMatchLevel(percent)
  const offset = CIRCUMFERENCE * (1 - (value ?? 0) / 100)

  const ariaLabel =
    value === null
      ? 'No match score'
      : `${value}% match, ${LEVEL_TEXT[level].toLowerCase()}`

  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className={`${styles.ring} ${styles[safeSize]} ${level ? styles[level] : ''} ${className}`.trim()}
      {...rest}
    >
      <svg className={styles.svg} viewBox="0 0 100 100" aria-hidden="true">
        <circle className={styles.track} cx="50" cy="50" r={RADIUS} />
        <circle
          className={styles.progress}
          cx="50"
          cy="50"
          r={RADIUS}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
        />
      </svg>
      <span className={styles.value} aria-hidden="true">
        <span className={styles.number}>
          {value === null ? '–' : value}
          {value !== null && <span className={styles.percentSign}>%</span>}
        </span>
        {safeSize === 'md' && value !== null && (
          <span className={styles.caption}>MATCH</span>
        )}
      </span>
    </div>
  )
}

export default MatchRing