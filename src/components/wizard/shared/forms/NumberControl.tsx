import React, { type InputHTMLAttributes } from 'react';
import './NumberControl.css';

interface NumberControlProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
    value: number;
    onChange: (value: number) => void;
    label?: string;
    width?: string;
    min?: number;
    max?: number;
    description?: string; // e.g. "Rango" below the input
}

export const NumberControl: React.FC<NumberControlProps> = ({
    value,
    onChange,
    label,
    width = '50px',
    min,
    max,
    description,
    className = '',
    style,
    ...props
}) => {
    return (
        <div className="number-control">
            <div className="number-control-row">
                {label && <span className="number-control-label">{label}</span>}
                <input
                    type="number"
                    value={value}
                    min={min}
                    max={max}
                    onChange={(e) => onChange(parseInt(e.target.value) || 0)}
                    className={`number-control-input ${className}`.trim()}
                    style={{ width, ...style }}
                    {...props}
                />
            </div>
            {description && (
                <span className="number-control-description">{description}</span>
            )}
        </div>
    );
};
