import React, { useState } from 'react';
import styles from './Input.module.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
    label?: string;
    error?: string;
    multiline?: boolean;
    rows?: number;
}

export default function Input({
    label,
    error,
    multiline = false,
    rows = 4,
    className = '',
    ...props
}: InputProps) {
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(false);

    const handleFocus = () => setIsFocused(true);
    const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setIsFocused(false);
        setHasValue(e.target.value !== '');
    };

    const inputClasses = `${styles.input} ${error ? styles.error : ''} ${className}`;
    const labelClasses = `${styles.label} ${isFocused || hasValue ? styles.floating : ''}`;

    return (
        <div className={styles.wrapper}>
            {multiline ? (
                <textarea
                    className={inputClasses}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    rows={rows}
                    {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
                />
            ) : (
                <input
                    className={inputClasses}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
                />
            )}
            {label && <label className={labelClasses}>{label}</label>}
            {error && <span className={styles.errorMessage}>{error}</span>}
        </div>
    );
}
