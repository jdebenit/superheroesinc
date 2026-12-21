import React, { useEffect, useState } from 'react';
import '../TacticPlayerTerminal.css'; // Reusing existing styles for now or add specific ones
import Modal from './Modal';
import { calculateAbsorbedDamage, type AbsorptionMode } from '../utils/tmtLogic';

interface EditStatModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    currentValue: number;
    changeValue: string;
    notes: string;
    onChangeValueChange: (value: string) => void;
    onNotesChange: (value: string) => void;
    onApply: (overrideDelta?: number, overrideNotes?: string) => void;
    /** Optional damage absorption (DAF/DAM) to enable the automatic damage calculator tab */
    absorptionValue?: number;
    absorptionLabel?: string;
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
    onApply,
    absorptionValue,
    absorptionLabel
}: EditStatModalProps) {
    const hasDamageCalculator = Boolean(absorptionLabel);
    const [mode, setMode] = useState<'damage' | 'manual'>(hasDamageCalculator ? 'damage' : 'manual');
    const [rawDamage, setRawDamage] = useState<string>('');
    const [absorptionMode, setAbsorptionMode] = useState<AbsorptionMode>('full');

    useEffect(() => {
        if (isOpen) {
            setMode(hasDamageCalculator ? 'damage' : 'manual');
            setRawDamage('');
            setAbsorptionMode('full');
        }
    }, [isOpen, hasDamageCalculator]);

    const baseDA = Math.max(0, absorptionValue || 0);
    const damageCalc = calculateAbsorbedDamage(
        parseInt(rawDamage || '0', 10) || 0,
        baseDA,
        absorptionMode,
        absorptionLabel || 'DA'
    );

    const parsedManualDelta = parseInt(changeValue || '0', 10) || 0;
    const activeDelta = mode === 'damage' ? damageCalc.delta : parsedManualDelta;
    const previewValue = Math.max(0, currentValue + activeDelta);

    const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (mode === 'damage') {
            if (damageCalc.rawDamage <= 0) return;
            const customNote = notes.trim();
            const finalNote = customNote
                ? `${customNote} (${damageCalc.autoNote})`
                : damageCalc.autoNote;
            onApply(damageCalc.delta, finalNote);
            onClose();
            return;
        }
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
                {hasDamageCalculator && (
                    <div className="edit-stat-mode-tabs" role="tablist">
                        <button
                            type="button"
                            role="tab"
                            aria-selected={mode === 'damage'}
                            className={`edit-stat-mode-tab${mode === 'damage' ? ' active damage' : ''}`}
                            onClick={() => setMode('damage')}
                        >
                            💥 Recibir daño
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={mode === 'manual'}
                            className={`edit-stat-mode-tab${mode === 'manual' ? ' active manual' : ''}`}
                            onClick={() => setMode('manual')}
                        >
                            ± Ajuste manual
                        </button>
                    </div>
                )}

                <div className="edit-stat-current">
                    <span className="label">Valor Actual:</span>
                    <span className="value">
                        {currentValue}
                        {activeDelta !== 0 && (
                            <span style={{ marginLeft: '0.5rem', fontSize: '0.9rem', color: activeDelta > 0 ? '#16a34a' : '#dc2626' }}>
                                → {previewValue}
                            </span>
                        )}
                    </span>
                </div>

                <form className="edit-stat-form" onSubmit={handleSubmit}>
                    {mode === 'damage' && hasDamageCalculator ? (
                        <>
                            <div className="form-group">
                                <label>Daño bruto recibido:</label>
                                <input
                                    type="number"
                                    min={0}
                                    className="change-input large"
                                    value={rawDamage}
                                    onChange={(e) => setRawDamage(e.target.value)}
                                    placeholder="0"
                                    autoFocus
                                />
                            </div>

                            <div className="form-group">
                                <label>Absorción ({absorptionLabel} base: <strong>{baseDA}</strong>):</label>
                                <div className="da-mode-grid">
                                    <button
                                        type="button"
                                        className={`da-mode-btn${absorptionMode === 'full' ? ' active' : ''}`}
                                        onClick={() => setAbsorptionMode('full')}
                                    >
                                        <span>Normal (×1)</span>
                                        <small>{absorptionLabel} {baseDA}</small>
                                    </button>
                                    <button
                                        type="button"
                                        className={`da-mode-btn${absorptionMode === 'half' ? ' active' : ''}`}
                                        onClick={() => setAbsorptionMode('half')}
                                    >
                                        <span>Mitad (÷2)</span>
                                        <small>{absorptionLabel} {Math.floor(baseDA / 2)}</small>
                                    </button>
                                    <button
                                        type="button"
                                        className={`da-mode-btn${absorptionMode === 'third' ? ' active' : ''}`}
                                        title="Armas cortantes reducen la DA a un tercio"
                                        onClick={() => setAbsorptionMode('third')}
                                    >
                                        <span>Un tercio (÷3)</span>
                                        <small>Cortante · {Math.floor(baseDA / 3)}</small>
                                    </button>
                                    <button
                                        type="button"
                                        className={`da-mode-btn${absorptionMode === 'ignore' ? ' active' : ''}`}
                                        onClick={() => setAbsorptionMode('ignore')}
                                    >
                                        <span>Ignorar (0)</span>
                                        <small>{absorptionLabel} 0</small>
                                    </button>
                                </div>
                            </div>

                            {damageCalc.rawDamage > 0 && (
                                <div className={`da-preview-box${damageCalc.netDamage === 0 ? ' absorbed' : ''}`}>
                                    {damageCalc.netDamage === 0 ? (
                                        <>🛡️ <strong>Absorbido por completo</strong> ({damageCalc.autoNote})</>
                                    ) : (
                                        <>💥 <strong>{damageCalc.autoNote}</strong></>
                                    )}
                                </div>
                            )}

                            <div className="form-group">
                                <label>Notas (opcional):</label>
                                <input
                                    type="text"
                                    className="notes-input"
                                    value={notes}
                                    onChange={(e) => onNotesChange(e.target.value)}
                                    placeholder="Ej. Espada, Cañón T-34... (se añade al desglose)"
                                />
                            </div>

                            <div className="modal-actions">
                                <button type="button" className="cancel-btn" onClick={onClose}>Cancelar</button>
                                <button
                                    type="submit"
                                    className="apply-btn large"
                                    disabled={damageCalc.rawDamage <= 0}
                                >
                                    {damageCalc.rawDamage > 0
                                        ? (damageCalc.netDamage > 0 ? `Aplicar daño (-${damageCalc.netDamage})` : 'Registrar (0 daño)')
                                        : 'Aplicar daño'}
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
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
                        </>
                    )}
                </form>
            </div>
        </Modal>
    );
}
