import React, { type TextareaHTMLAttributes } from 'react';
import './ComicTextArea.css';

interface ComicTextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: React.ReactNode;
}

export const ComicTextArea: React.FC<ComicTextAreaProps> = ({
    label,
    className = '',
    style,
    ...props
}) => {
    return (
        <div className="comic-textarea-group">
            {label && (
                <label className="comic-textarea-label">
                    {/* Default indicator if label is string, else render passed node */}
                    <span className="comic-textarea-indicator"></span>
                    {label}
                </label>
            )}
            <textarea
                className={`comic-textarea-input ${className}`.trim()}
                style={{ minWidth: '100%', maxWidth: '100%', ...style }}
                {...props}
            />
        </div>
    );
};
