import React, { type ButtonHTMLAttributes, type ReactNode } from 'react';
import './PixelButton.css';

export interface PixelButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'warning' | 'info' | 'custom' |
    'vampirico' | 'alterado' | 'sobrenatural' | 'thals' | 'divino' | 'terrano' | 'guardian' | 'dotado' | 'cosmico' | 'mutante' | 'ente' | 'psiquico';
    customClass?: string;
}

export const PixelButton: React.FC<PixelButtonProps> = ({
    children,
    variant = 'primary',
    customClass = '',
    className = '',
    ...props
}) => {
    const variantClass = variant !== 'custom' ? `pixel-button--${variant}` : '';

    return (
        <button
            className={`pixel-button ${variantClass} ${customClass} ${className}`.replace(/\s+/g, ' ').trim()}
            {...props}
        >
            {children}
        </button>
    );
};
