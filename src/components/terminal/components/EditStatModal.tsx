
import React from 'react';
import '../TacticPlayerTerminal.css'; // Reusing existing styles for now or add specific ones
import Modal from './Modal';

interface EditStatModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    currentValue: number;
    changeValue: string;
    notes: string;
    onChangeValueChange: (value: string) => void;
    onNotesChange: (value: string) => void;
    onApply: () => void;
}

export default function EditStatModal({
    isOpen,
    onClose,
    title,
    currentValue,
    changeValue,
    notes,
    onChangeValueChange,
    onNotesChange,
    onApply
}: EditStatModalProps) {
    const parsedDelta = parseInt(changeValue || '0', 10) || 0;
    const previewValue = Math.max(0, currentValue + parsedDelta);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onApply();
        onClose();
    };

    const adjustBy = (delta: number) => {
        onChangeValueChange(String((parseInt(changeValue || '0', 10) || 0) + delta));
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={title}
            className="edit-stat-modal"
        >
            <div className="history-modal-body">
                <div className="edit-stat-current">
                    <span className="label">Valor Actual:</span>
                    <span className="value">
                        {currentValue}
                        {parsedDelta !== 0 && (
                            <span style={{ marginLeft: '0.5rem', fontSize: '0.9rem', color: parsedDelta > 0 ? '#16a34a' : '#dc2626' }}>
                                → {previewValue}
                            </span>
                        )}
                    </span>
                </div>

                <form className="edit-stat-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Cambio (+/-):</label>
                        <input
                            type="number"
                            className="change-input large"
                            value={changeValue}
                            onChange={(e) => onChangeValueChange(e.target.value)}
                            placeholder="0"
                            autoFocus
                        />
                        <div className="quick-adjust-grid">
                            <button type="button" className="quick-btn positive" onClick={() => adjustBy(1)}>+1</button>
                            <button type="button" className="quick-btn positive" onClick={() => adjustBy(5)}>+5</button>
                            <button type="button" className="quick-btn positive" onClick={() => adjustBy(10)}>+10</button>
                            <button type="button" className="quick-btn negative" onClick={() => adjustBy(-1)}>-1</button>
                            <button type="button" className="quick-btn negative" onClick={() => adjustBy(-5)}>-5</button>
                            <button type="button" className="quick-btn negative" onClick={() => adjustBy(-10)}>-10</button>
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Notas:</label>
                        <input
                            type="text"
                            className="notes-input"
                            value={notes}
                            onChange={(e) => onNotesChange(e.target.value)}
                            placeholder="Razón del cambio..."
                        />
                    </div>

                    <div className="modal-actions">
                        <button type="button" className="cancel-btn" onClick={onClose}>Cancelar</button>
                        <button type="submit" className="apply-btn large">Aplicar Cambio</button>
                    </div>
                </form>
            </div>
        </Modal>
    );
}
