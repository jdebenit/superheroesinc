import { useState } from 'react';
import { type TmtCharacterEntry, type TmtGroup, type HistoryEntry } from '../hooks/useTmtStore';
import { charName, getIniciativa, getBaseIniciativa } from '../utils/tmtUtils';
import { getCharacterAbsorption } from '../utils/tmtLogic';
import GroupFilterBar from './GroupFilterBar';
import CombatCard from './CombatCard';
import CombatTable from './CombatTable';
import EditStatModal from './EditStatModal';
import HistoryModal from './HistoryModal';
import Modal from './Modal';
import './CombateScreen.css';

interface SessionDetails {
    name: string;
    description: string;
    notes: string;
}

interface CombateScreenProps {
    characters: TmtCharacterEntry[];
    groups: TmtGroup[];
    activeGroupIds: string[];
    currentTurn: number;
    currentRound: number;
    details: SessionDetails;
    onUpdateDetails: (details: SessionDetails) => void;
    onUpdateActiveGroups: (ids: string[]) => void;
    onUpdateInitiative: (id: string, value: number, roll?: number) => void;
    onUpdateUsedActions: (id: string, count: number) => void;
    onUpdateCombatNote: (id: string, note: string) => void;
    onUpdateForm: (id: string, formId: string) => void;
    onUpdateStat: (id: string, type: 'health' | 'mental' | 'willpower', change: number, notes: string) => void;
    onDeleteHistoryEntry: (charId: string, entry: HistoryEntry) => void;
    onUpdateInitiativeMod: (id: string, value: number) => void;
    onResetAllActions: () => void;
    onResetCombat: () => void;
    onToggleVisibility: (id: string) => void;
    onUpdateCombatState: (turn: number, round?: number) => void;
}

export default function CombateScreen({
    characters,
    groups,
    activeGroupIds,
    currentTurn,
    currentRound,
    details,
    onUpdateDetails,
    onUpdateActiveGroups,
    onUpdateInitiative,
    onUpdateUsedActions,
    onUpdateCombatNote,
    onUpdateForm,
    onUpdateStat,
    onDeleteHistoryEntry,
    onUpdateInitiativeMod,
    onResetAllActions,
    onResetCombat,
    onToggleVisibility,
    onUpdateCombatState
}: CombateScreenProps) {
    const [viewMode, setViewMode] = useState<'cards' | 'table'>('table');
    const [showConfirmInicModal, setShowConfirmInicModal] = useState(false);
    const [showNotesModal, setShowNotesModal] = useState(false);
    const [editModal, setEditModal] = useState<{ isOpen: boolean; charId: string; type: 'health' | 'mental' | 'willpower' }>({
        isOpen: false, charId: '', type: 'health'
    });
    const [historyModal, setHistoryModal] = useState<{ isOpen: boolean; charId: string }>({
        isOpen: false, charId: ''
    });

    const [changeVal, setChangeVal] = useState('');
    const [notes, setNotes] = useState('');

    const filtered = characters.filter(c => activeGroupIds.length === 0 || activeGroupIds.some(gid => c.groupIds.includes(gid)));
    const sorted = [...filtered].sort((a, b) => getIniciativa(b) - getIniciativa(a));
    const safeTurn = sorted.length > 0 ? Math.min(currentTurn, sorted.length - 1) : 0;
    const activeCombatant = sorted[safeTurn];
    const selectedChar = characters.find(c => c.id === (editModal.isOpen ? editModal.charId : historyModal.charId));
    const selectedAbsorption = editModal.isOpen && selectedChar
        ? getCharacterAbsorption(selectedChar.characterData, editModal.type, selectedChar.activeFormId || 'base')
        : null;

    const toggleGroup = (groupId: string) => {
        const next = activeGroupIds.includes(groupId)
            ? activeGroupIds.filter(id => id !== groupId)
            : [...activeGroupIds, groupId];
        onUpdateActiveGroups(next);
    };

    const openEdit = (id: string, type: 'health' | 'mental' | 'willpower') => {
        setEditModal({ isOpen: true, charId: id, type });
        setChangeVal('');
        setNotes('');
    };

    const openHistory = (id: string) => {
        setHistoryModal({ isOpen: true, charId: id });
    };

    const handleApply = (overrideDelta?: number, overrideNotes?: string) => {
        const finalDelta = overrideDelta !== undefined ? overrideDelta : (parseInt(changeVal, 10) || 0);
        const finalNotes = overrideNotes !== undefined ? overrideNotes : notes;
        onUpdateStat(editModal.charId, editModal.type, finalDelta, finalNotes);
        setEditModal(prev => ({ ...prev, isOpen: false }));
    };

    const handleConfirmInic = () => {
        filtered.forEach(c => {
            const roll = Math.floor(Math.random() * 100) + 1;
            onUpdateInitiative(c.id, getBaseIniciativa(c) + roll, roll);
        });
        onUpdateCombatState(0);
        setShowConfirmInicModal(false);
    };

    const handleNextTurn = () => {
        if (sorted.length === 0) return;
        const nextTurn = (safeTurn + 1) % sorted.length;
        if (nextTurn === 0) {
            onResetAllActions();
            onUpdateCombatState(0, currentRound + 1);
        } else {
            onUpdateCombatState(nextTurn);
        }
    };

    const handleResetCombat = () => {
        if (window.confirm('¿Reiniciar el combate?\n\nRestaurará PV, EQM y Voluntad al máximo, limpiará historiales y notas tácticas, y volverá al Asalto 1 (conservando personajes, grupos y notas de sesión).')) {
            onResetCombat();
        }
    };

    return (
        <div className="tmt-screen">
            <div className="tmt-screen-banner">
                <span className="tmt-screen-banner-icon">⚔️</span>
                <div className="tmt-screen-banner-text">
                    <h2>Combate — Asalto {currentRound}</h2>
                    <p>
                        Combatientes: <strong>{filtered.length}</strong>
                        {activeCombatant && (
                            <> | Turno {safeTurn + 1}/{sorted.length}: <strong>{charName(activeCombatant)}</strong></>
                        )}
                    </p>
                </div>
                <div className="tmt-screen-actions" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <button
                        type="button"
                        className="tmt-header-btn"
                        onClick={() => setShowNotesModal(true)}
                        title="Consultar o editar notas de la sesión sin salir de Combate"
                    >
                        📝 Notas
                    </button>
                    <button
                        type="button"
                        className="tmt-header-btn"
                        onClick={handleResetCombat}
                        disabled={characters.length === 0}
                        title="Restaurar PV/EQM/VLT al máximo y volver al Asalto 1 sin borrar personajes"
                    >
                        🔄 Reiniciar combate
                    </button>
                </div>
            </div>

            <GroupFilterBar
                groups={groups}
                selectedGroupIds={activeGroupIds}
                onToggleGroup={toggleGroup}
                onClearFilters={() => onUpdateActiveGroups([])}
            />

            <div className="tmt-section">
                <div className="tmt-section-header combat-unified-header">
                    <div className="tmt-initiative-actions-group">
                        {sorted.length > 0 && (
                            <button type="button" className="tmt-add-btn combat-primary-turn-btn" onClick={handleNextTurn}>
                                Sig. Combatiente ▶
                            </button>
                        )}
                        <button
                            type="button"
                            className="tmt-header-btn tmt-btn-next-round"
                            onClick={() => { onResetAllActions(); onUpdateCombatState(0, currentRound + 1); }}
                        >
                            🔄 Sig. Asalto
                        </button>
                        <button
                            type="button"
                            className="tmt-header-btn tmt-btn-calculate"
                            disabled={filtered.length === 0}
                            onClick={() => setShowConfirmInicModal(true)}
                        >
                            🎲 Iniciativas
                        </button>
                    </div>

                    <div className="tmt-view-toggle">
                        <button
                            type="button"
                            className={`tmt-toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
                            onClick={() => setViewMode('table')}
                        >
                            📊 Tabla
                        </button>
                        <button
                            type="button"
                            className={`tmt-toggle-btn ${viewMode === 'cards' ? 'active' : ''}`}
                            onClick={() => setViewMode('cards')}
                        >
                            🎴 Tarjetas
                        </button>
                    </div>
                </div>

                {sorted.length === 0 ? (
                    <p style={{ textAlign: 'center', padding: '2.5rem 1.5rem', color: '#64748b' }}>
                        {characters.length === 0
                            ? 'No hay personajes cargados todavía. Ve a la pestaña 🎭 Personajes para importar PJs, PNJs o criaturas.'
                            : 'No hay combatientes en los grupos seleccionados.'}
                    </p>
                ) : viewMode === 'cards' ? (
                    <div className="tmt-combat-grid">
                        {sorted.map((e, idx) => (
                            <CombatCard
                                key={e.id}
                                entry={e}
                                index={idx}
                                isCurrent={idx === safeTurn}
                                onOpenEdit={openEdit}
                                onOpenHistory={openHistory}
                                onUpdateUsedActions={onUpdateUsedActions}
                                onUpdateInitiative={onUpdateInitiative}
                                onUpdateModifier={onUpdateInitiativeMod}
                                onToggleVisibility={onToggleVisibility}
                                onUpdateCombatNote={onUpdateCombatNote}
                                onUpdateForm={onUpdateForm}
                            />
                        ))}
                    </div>
                ) : (
                    <CombatTable
                        characters={sorted}
                        currentTurn={safeTurn}
                        onOpenEdit={openEdit}
                        onOpenHistory={openHistory}
                        onUpdateUsedActions={onUpdateUsedActions}
                        onUpdateInitiative={onUpdateInitiative}
                        onUpdateModifier={onUpdateInitiativeMod}
                        onToggleVisibility={onToggleVisibility}
                        onUpdateCombatNote={onUpdateCombatNote}
                        onUpdateForm={onUpdateForm}
                    />
                )}
            </div>

            <Modal isOpen={showConfirmInicModal} onClose={() => setShowConfirmInicModal(false)} title="Confirmar Iniciativas">
                <p>¿Calcular iniciativa (1d100 + Base) para los <strong>{filtered.length}</strong> combatientes activos?</p>
                <div className="tmt-modal-actions">
                    <button type="button" className="tmt-cancel-btn" onClick={() => setShowConfirmInicModal(false)}>Cancelar</button>
                    <button type="button" className="tmt-add-btn" onClick={handleConfirmInic}>Confirmar</button>
                </div>
            </Modal>

            <Modal
                isOpen={showNotesModal}
                onClose={() => setShowNotesModal(false)}
                title={`📝 Notas de Sesión${details.name ? ` — ${details.name}` : ''}`}
                contentStyle={{ maxWidth: '680px', width: '94%' }}
            >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                    {details.description && (
                        <div className="combat-session-desc-box">
                            {details.description}
                        </div>
                    )}
                    <textarea
                        className="tmt-details-textarea notes"
                        rows={10}
                        placeholder="Apuntes rápidos del Guionista durante el combate..."
                        value={details.notes || ''}
                        onChange={(e) => onUpdateDetails({ ...details, notes: e.target.value })}
                    />
                </div>
            </Modal>

            {editModal.isOpen && selectedChar && (
                <EditStatModal
                    isOpen={editModal.isOpen}
                    onClose={() => setEditModal(m => ({ ...m, isOpen: false }))}
                    title={`${charName(selectedChar)} — ${editModal.type === 'health' ? 'Puntos de Vida' : (editModal.type === 'mental' ? 'Equilibrio Mental' : 'Voluntad')}`}
                    currentValue={
                        editModal.type === 'health' ? (selectedChar.currentHealth || 0) :
                            (editModal.type === 'mental' ? (selectedChar.currentMental || 0) : (selectedChar.currentWillpower || 0))
                    }
                    changeValue={changeVal}
                    notes={notes}
                    onChangeValueChange={setChangeVal}
                    onNotesChange={setNotes}
                    onApply={handleApply}
                    absorptionValue={selectedAbsorption?.value}
                    absorptionLabel={selectedAbsorption?.label}
                />
            )}

            {historyModal.isOpen && selectedChar && (
                <HistoryModal
                    show={historyModal.isOpen}
                    onClose={() => setHistoryModal(m => ({ ...m, isOpen: false }))}
                    type="all"
                    characterName={charName(selectedChar)}
                    history={selectedChar.history || []}
                    onDeleteEntry={(entry) => onDeleteHistoryEntry(selectedChar.id, entry)}
                />
            )}
        </div>
    );
}
