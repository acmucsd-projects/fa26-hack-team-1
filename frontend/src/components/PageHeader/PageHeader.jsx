import Logo from '../Logo/Logo'
import styles from './PageHeader.module.css'

function PageHeader({ title, subtitle, showLogo = false, align = 'left' }) {
  const safeAlign = align === 'center' ? 'center' : 'left'

  return (
    <header className={`${styles.header} ${styles[safeAlign]}`}>
      {showLogo && <Logo />}
      <h1 className={styles.title}>{title}</h1>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </header>
  )
}

export default PageHeader