import styles from './Button.module.css'

function Button({
    children, 
    variant = 'primary', 
    size = 'md', 
    fullWidth = false, 
    onClick, 
    disabled = false, 
    type = 'button',
    className = '',
    ...rest
}) {
        const buttonClassName = [
            styles.button,
            styles[variant],
            styles[size],
            fullWidth ? styles.fullWidth : '',
            className,
        ].filter(Boolean).join(' ')
        
        return(
            <button
            className={buttonClassName}
            onClick={onClick}
            disabled={disabled}
            type={type}
            {...rest}
            >
                {children}
                </button>
        )
    }

    export default Button