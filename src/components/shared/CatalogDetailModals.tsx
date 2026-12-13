import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import type { Power } from '../../data/powers';
import { POWERS_DETAILS } from '../../data/powers/index';
import { BOOK_URLS, type Spell } from '../../data/spells';
import { SPELLS_DETAILS } from '../../data/spells/index';
import type { TechModuleDefinition } from '../../data/techModules';
import './CatalogDetailModals.css';

function useModalBehavior(isOpen: boolean, onClose: () => void) {
    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        const prevOverflow = document.body.style.overflow;
        window.addEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = prevOverflow;
        };
    }, [isOpen, onClose]);
}

interface PowerDetailModalProps {
    power: Power | null;
    onClose: () => void;
}

export const PowerDetailModal: React.FC<PowerDetailModalProps> = ({ power, onClose }) => {
    useModalBehavior(Boolean(power), onClose);
    if (!power || typeof document === 'undefined') return null;

    const details = POWERS_DETAILS[power.id];
    const bookName = power.book || 'Superhéroes INC. Tercera Edición';
    const bookUrl = BOOK_URLS[bookName] || BOOK_URLS['Superhéroes INC. Tercera Edición'];

    return createPortal(
        <div className="catalog-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={power.name}>
            <div className="catalog-modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="catalog-modal-header">
                    <h2>{power.name}</h2>
                    <button type="button" className="catalog-modal-close" onClick={onClose} aria-label="Cerrar">
                        &times;
                    </button>
                </div>
                <div className="catalog-modal-body">
                    <div className="catalog-modal-meta">
                        <span className="catalog-modal-cost">PC: {power.formula}</span>
                        {power.skillCalc && (
                            <span className="catalog-modal-extra">
                                <strong>Valor:</strong> {power.skillCalc}
                            </span>
                        )}
                        {power.book && (
                            <span className="catalog-modal-source">
                                📖 <strong>Fuente:</strong> {power.book}
                                {power.page ? ` (pág. ${power.page})` : ''}
                            </span>
                        )}
                    </div>

                    {details ? (
                        <>
                            <div className="catalog-modal-description">
                                {details.description.split('\n\n').map((para, i) => (
                                    <p key={i}>{para}</p>
                                ))}
                            </div>

                            {details.ranks && details.ranks.length > 0 && (
                                <div className="catalog-modal-section">
                                    <h4>Rangos</h4>
                                    <ul className="catalog-modal-ranks-list">
                                        {details.ranks.map((r, i) => (
                                            <li key={i} className="catalog-modal-rank-item">
                                                <span className="catalog-rank-badge">{r.level}</span>
                                                <p className="catalog-rank-text">{r.text}</p>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {details.important && (
                                <div className="catalog-modal-section catalog-modal-important">
                                    <h4>Importante</h4>
                                    <p>{details.important}</p>
                                </div>
                            )}

                            {details.uncontrolled && (
                                <div className="catalog-modal-section catalog-modal-uncontrolled">
                                    <h4>Descontrol</h4>
                                    <p>{details.uncontrolled}</p>
                                </div>
                            )}

                            {(details.positiveExamples || details.negativeExamples) && (
                                <div className="catalog-modal-section catalog-modal-custom">
                                    <h4>Personalización</h4>
                                    {details.positiveExamples && (
                                        <p><strong>Ejemplos positivos:</strong> {details.positiveExamples}</p>
                                    )}
                                    {details.negativeExamples && (
                                        <p><strong>Ejemplos negativos:</strong> {details.negativeExamples}</p>
                                    )}
                                </div>
                            )}

                            <div className="catalog-modal-book-footer">
                                <span>Muestra oficial del manual.</span>
                                <a href={bookUrl} target="_blank" rel="noopener noreferrer" className="catalog-modal-book-link">
                                    Ver manual oficial →
                                </a>
                            </div>
                        </>
                    ) : (
                        <div className="catalog-modal-book-cta">
                            <h4>📖 Disponible en el manual oficial</h4>
                            <p>
                                La descripción completa, reglas de aplicación y tabla de efectos de{' '}
                                <strong>{power.name}</strong> forman parte de los manuales oficiales de{' '}
                                <strong>Superhéroes INC.</strong>
                            </p>
                            <div className="catalog-modal-cta-actions">
                                <a href={bookUrl} target="_blank" rel="noopener noreferrer" className="catalog-modal-cta-btn">
                                    Conseguir {bookName} →
                                </a>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>,
        document.body
    );
};

interface SpellDetailModalProps {
    spell: Spell | null;
    onClose: () => void;
}

export const SpellDetailModal: React.FC<SpellDetailModalProps> = ({ spell, onClose }) => {
    useModalBehavior(Boolean(spell), onClose);
    if (!spell || typeof document === 'undefined') return null;

    const details = SPELLS_DETAILS[spell.id];
    const bookName = spell.book || 'Superhéroes INC. Tercera Edición';
    const bookUrl = BOOK_URLS[bookName] || BOOK_URLS['Superhéroes INC. Tercera Edición'];

    return createPortal(
        <div className="catalog-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={spell.name}>
            <div className="catalog-modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="catalog-modal-header">
                    <h2>{spell.name}</h2>
                    <button type="button" className="catalog-modal-close" onClick={onClose} aria-label="Cerrar">
                        &times;
                    </button>
                </div>
                <div className="catalog-modal-body">
                    <div className="catalog-modal-meta">
                        <span className="catalog-modal-cost">Coste: {spell.cost} EM por rango</span>
                        <span className="catalog-modal-extra">
                            <strong>Requisitos:</strong> {spell.requirements}
                        </span>
                        {spell.book && (
                            <span className="catalog-modal-source">
                                📖 <strong>Fuente:</strong> {spell.book}
                                {spell.page ? ` (pág. ${spell.page})` : ''}
                            </span>
                        )}
                    </div>

                    {details ? (
                        <>
                            {details.description && (
                                <div className="catalog-modal-description">
                                    {details.description.split('\n\n').map((para, i) => (
                                        <p key={i}>{para}</p>
                                    ))}
                                </div>
                            )}

                            {details.ranks && details.ranks.length > 0 && (
                                <div className="catalog-modal-section">
                                    <h4>Rangos del Hechizo</h4>
                                    <ol className="catalog-modal-ranks-list">
                                        {details.ranks.map((rankText, idx) => (
                                            <li key={idx} className="catalog-modal-rank-item">
                                                <span className="catalog-rank-number">{idx + 1}</span>
                                                <p className="catalog-rank-text">{rankText}</p>
                                            </li>
                                        ))}
                                    </ol>
                                </div>
                            )}

                            {details.mastery && (
                                <div className="catalog-modal-section catalog-modal-mastery">
                                    <h4>Maestría</h4>
                                    <p>{details.mastery}</p>
                                </div>
                            )}

                            <div className="catalog-modal-book-footer">
                                <span>Muestra oficial del manual.</span>
                                <a href={bookUrl} target="_blank" rel="noopener noreferrer" className="catalog-modal-book-link">
                                    Ver manual oficial →
                                </a>
                            </div>
                        </>
                    ) : (
                        <div className="catalog-modal-book-cta">
                            <h4>📖 Disponible en el manual oficial</h4>
                            <p>
                                La descripción completa, los efectos por rango y la maestría de{' '}
                                <strong>{spell.name}</strong> forman parte de los manuales oficiales de{' '}
                                <strong>Superhéroes INC.</strong>
                            </p>
                            <div className="catalog-modal-cta-actions">
                                <a href={bookUrl} target="_blank" rel="noopener noreferrer" className="catalog-modal-cta-btn">
                                    Conseguir {bookName} →
                                </a>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>,
        document.body
    );
};

interface TechModuleDetailModalProps {
    module: TechModuleDefinition | null;
    onClose: () => void;
}

export const TechModuleDetailModal: React.FC<TechModuleDetailModalProps> = ({ module, onClose }) => {
    useModalBehavior(Boolean(module), onClose);
    if (!module || typeof document === 'undefined') return null;

    const bookName = module.book || 'Superhéroes INC. Tercera Edición';
    const bookUrl = BOOK_URLS[bookName] || BOOK_URLS['Superhéroes INC. Tercera Edición'];

    return createPortal(
        <div className="catalog-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={module.name}>
            <div className="catalog-modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="catalog-modal-header">
                    <h2>{module.name}</h2>
                    <button type="button" className="catalog-modal-close" onClick={onClose} aria-label="Cerrar">
                        &times;
                    </button>
                </div>
                <div className="catalog-modal-body">
                    <div className="catalog-modal-meta">
                        <span className="catalog-modal-cost">Coste: {module.cost} PC</span>
                        <span className="catalog-modal-extra">
                            <strong>Tipo:</strong> {module.type || 'General'}
                        </span>
                        {module.locations && module.locations.length > 0 && (
                            <span className="catalog-modal-extra">
                                <strong>Localización:</strong> {module.locations.join(', ')}
                            </span>
                        )}
                        {module.book && (
                            <span className="catalog-modal-source">
                                📖 <strong>Fuente:</strong> {module.book}
                                {module.page ? ` (pág. ${module.page})` : ''}
                            </span>
                        )}
                    </div>

                    {module.description && (
                        <div className="catalog-modal-description">
                            {module.description.split('\n\n').map((para, i) => (
                                <p key={i}>{para}</p>
                            ))}
                        </div>
                    )}

                    <div className="catalog-modal-book-footer">
                        <span>Referencia oficial del manual.</span>
                        <a href={bookUrl} target="_blank" rel="noopener noreferrer" className="catalog-modal-book-link">
                            Ver manual oficial →
                        </a>
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
};
