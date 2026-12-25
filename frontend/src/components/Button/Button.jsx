import styles from './Button.module.css'

function Button({
    children, 
    variant = 'primary', 
    size = 'md', 
    fullWidth = false, 
    onClick, 
    disabled = false, 
    type = 'button'}) {
        const className = [
            styles.button,
            styles[variant],
            styles[size],
            fullWidth ? styles.fullWidth : '',
        ].filter(Boolean).join(' ')
        
        return(
            <button
            className={className}
            onClick={onClick}
            disabled={disabled}
            type={type}
            >
                {children}
                </button>
        )
    }

    export default Button