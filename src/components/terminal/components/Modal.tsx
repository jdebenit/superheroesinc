import React, { useEffect } from 'react';
import '../CommonTerminal.css';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
    headerActions?: React.ReactNode;
    className?: string;
    contentStyle?: React.CSSProperties;
}

export default function Modal({
    isOpen,
    onClose,
    title,
    children,
    headerActions,
    className = '',
    contentStyle
}: ModalProps) {
    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className={`modal-content ${className}`}
                style={contentStyle}
                role="dialog"
                aria-modal="true"
                aria-label={title}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="modal-header">
                    <h3>{title}</h3>
                    <div className="modal-header-actions" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        {headerActions}
                        <button type="button" className="close-btn" onClick={onClose} aria-label="Cerrar">&times;</button>
                    </div>
                </div>
                <div className="modal-body">
                    {children}
                </div>
            </div>
        </div>
    );
}
