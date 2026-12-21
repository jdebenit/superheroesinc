
import { useMemo } from 'react';
import { type TmtCharacterEntry } from '../hooks/useTmtStore';
import {
    charName,
    getStatValue,
    getBaseIniciativa,
    getIniciativa,
    getAcciones,
    INITIATIVE_MODS,
    openPlayerTerminal
} from '../utils/tmtUtils';
import { computeCharacterSheetData } from '../../character/hooks/useCharacterSheetData';
import { getPowerTransformationConfig, WEREWOLF_TRANSITION_FORM_ID } from '../../../utils/calculations/formCalculations';
import CharacterSheet from '../../character/CharacterSheet';
import MiniStatCard from './MiniStatCard';
import TerminalAvatar from './TerminalAvatar';

interface CombatCardProps {
    entry: TmtCharacterEntry;
    index: number;
    isCurrent: boolean;
    onOpenEdit: (id: string, type: 'health' | 'mental' | 'willpower') => void;
    onOpenHistory: (id: string) => void;
    onUpdateUsedActions: (id: string, count: number) => void;
    onUpdateInitiative: (id: string, value: number, roll?: number) => void;
    onUpdateModifier: (id: string, value: number) => void;
    onToggleVisibility: (id: string) => void;
    onUpdateCombatNote: (id: string, note: string) => void;
    onUpdateForm: (id: string, formId: string) => void;
}


export default function CombatCard({
    entry,
    index,
    isCurrent,
    onOpenEdit,
    onOpenHistory,
    onUpdateUsedActions,
    onUpdateInitiative,
    onUpdateModifier,
    onToggleVisibility,
    onUpdateCombatNote,
    onUpdateForm
}: CombatCardProps) {
    const isNpc = entry.role === 'pnj';
    const displayName = charName(entry);
    const sheetData = useMemo(
        () => computeCharacterSheetData(entry.characterData, entry.activeFormId || 'base'),
        [entry.characterData, entry.activeFormId]
    );
    const os = sheetData.otherStats;
    const availableForms = sheetData.availableForms;
    const effectiveFormId = sheetData.effectiveFormId;
    const maxActions = getAcciones(entry);
    const historyCount = entry.history?.length || 0;

    return (
        <div className={`tmt-combat-card${isCurrent ? ' is-current-turn' : ''}${entry.isHidden ? ' is-hidden-card' : ''}`}>
            <div className="tmt-combat-card-header">
                <span className={`combat-turn-rank${isCurrent ? ' active' : ''}`}>{index + 1}</span>
                <CharacterSheet
                    character={entry.characterData}
                    initialFormId={effectiveFormId}
                    renderTrigger={(open) => (
                        <button
                            type="button"
                            className="combat-card-identity-btn"
                            onClick={open}
                            title="Abrir ficha detallada"
                        >
                            <TerminalAvatar
                                icon={entry.characterData.icon}
                                name={displayName}
                                className={`tmt-entity-avatar${isNpc ? ' npc' : ''}`}
                            />
                            <div className="combat-card-title-wrap">
                                <p className="tmt-combat-card-name">
                                    {displayName}
                                    {entry.isHidden && <span className="hidden-label"> (Oculto)</span>}
                                </p>
                                <span className={`tmt-combat-card-badge ${entry.role}`}>
                                    {entry.role.toUpperCase()}
                                </span>
                            </div>
                        </button>
                    )}
                />

                <div className="row-actions">
                    <button
                        type="button"
                        className="row-action-btn"
                        onClick={() => onOpenHistory(entry.id)}
                        title={`Historial de cambios (${historyCount})`}
                    >
                        📜{historyCount > 0 && <span className="action-count-dot">{historyCount}</span>}
                    </button>
                    <button
                        type="button"
                        className={`row-action-btn${entry.isHidden ? ' is-muted' : ''}`}
                        onClick={() => onToggleVisibility(entry.id)}
                        title={entry.isHidden ? 'Oculto en TPT (clic para mostrar)' : 'Visible en TPT (clic para ocultar)'}
                    >
                        {entry.isHidden ? '👁️‍🗨️' : '👁️'}
                    </button>
                    <button
                        type="button"
                        className="row-action-btn"
                        onClick={() => openPlayerTerminal(entry)}
                        title="Abrir en Tactic Player Terminal (TPT)"
                    >
                        🎮
                    </button>
                </div>
            </div>

            {availableForms.length > 0 && (
                <div className="combat-card-form-strip">
                    <span className="combat-card-form-label">🔄 Forma:</span>
                    <select
                        className={`combat-form-select${effectiveFormId !== 'base' ? ' is-transformed' : ''}`}
                        title="Cambiar forma / transformación activa"
                        value={effectiveFormId}
                        onChange={(ev) => onUpdateForm(entry.id, ev.target.value)}
                    >
                        <option value="base">👤 Forma Base</option>
                        {availableForms.map((form) => {
                            const powerCfg = getPowerTransformationConfig(form.id);
                            const icon = form.id === WEREWOLF_TRANSITION_FORM_ID ? '🐺' : (powerCfg?.icon || '🔄');
                            return (
                                <option key={form.id} value={form.id}>
                                    {icon} {form.name}
                                </option>
                            );
                        })}
                    </select>
                </div>
            )}

            <div className="combat-card-init-strip">
                <div className="tmt-initiative-actions-tracker" title="Acciones por asalto (clic para marcar/desmarcar)">
                    {Array.from({ length: maxActions }).map((_, dotIdx) => (
                        <span
                            key={dotIdx}
                            className={`tmt-action-dot${(entry.usedActions || 0) > dotIdx ? ' used' : ''}`}
                            title={`Acción ${dotIdx + 1} de ${maxActions}`}
                            onClick={() =>
                                onUpdateUsedActions(entry.id, (entry.usedActions || 0) > dotIdx ? dotIdx : dotIdx + 1)
                            }
                        />
                    ))}
                </div>
                <div className="combat-init-controls">
                    <span className="tmt-initiative-icon" title="Iniciativa">⚡</span>
                    <input
                        type="number"
                        className="tmt-initiative-input combat-init-input"
                        value={getIniciativa(entry)}
                        onChange={(ev) => onUpdateInitiative(entry.id, parseInt(ev.target.value, 10) || 0)}
                    />
                    <button
                        type="button"
                        className="tmt-dice-btn combat-mini-btn"
                        title={`Tirar 1d100 + Base (${getBaseIniciativa(entry)})`}
                        onClick={() => {
                            const roll = Math.floor(Math.random() * 100) + 1;
                            onUpdateInitiative(entry.id, getBaseIniciativa(entry) + roll, roll);
                        }}
                    >
                        🎲
                    </button>
                    <select
                        className="tmt-initiative-mod-select combat-mod-select"
                        title="Modificador de iniciativa"
                        value={entry.initiativeMod || 0}
                        onChange={(ev) => onUpdateModifier(entry.id, parseInt(ev.target.value, 10))}
                    >
                        {INITIATIVE_MODS.map((m) => (
                            <option key={m.label} value={m.value}>
                                {m.value === 0 ? 'Normal' : `${m.label} (${m.value})`}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="tmt-combat-card-body">
                <MiniStatCard
                    label="PVs"
                    max={entry.maxHealth || 1}
                    current={entry.currentHealth || 0}
                    type="health"
                    onEdit={() => onOpenEdit(entry.id, 'health')}
                />
                <MiniStatCard
                    label="EQM"
                    max={entry.maxMental || 1}
                    current={entry.currentMental || 0}
                    type="mental"
                    onEdit={() => onOpenEdit(entry.id, 'mental')}
                />
                <MiniStatCard
                    label="VLT"
                    max={entry.maxWillpower || 0}
                    current={entry.currentWillpower || 0}
                    type="willpower"
                    onEdit={() => onOpenEdit(entry.id, 'willpower')}
                    color="#9b59b6"
                />

                <div className="tmt-combat-stats-extras">
                    <div className="tmt-stat-extra"><span className="label">Parada Física</span> <span className="value">{getStatValue(os, "Parada Física")}</span></div>
                    <div className="tmt-stat-extra"><span className="label">Parada Mental</span> <span className="value">{getStatValue(os, "Parada Mental")}</span></div>
                    <div className="tmt-stat-extra"><span className="label">D.A. Físico</span> <span className="value">{getStatValue(os, "Daño absorbido físico")}</span></div>
                    <div className="tmt-stat-extra"><span className="label">D.A. Mental</span> <span className="value">{getStatValue(os, "Daño absorbido mental")}</span></div>
                    <div className="tmt-stat-extra"><span className="label">Mod. Impacto</span> <span className="value">{getStatValue(os, "Modificador de impacto")}</span></div>
                    <div className="tmt-stat-extra"><span className="label">Mod. Psiónico</span> <span className="value">{getStatValue(os, "Modificador Psiónico")}</span></div>
                </div>

                <input
                    type="text"
                    className="tmt-combat-note-input tmt-combat-note-input--card"
                    placeholder="📝 Nota táctica (ej. Cubierto, -20)..."
                    value={entry.combatNote || ''}
                    onChange={(e) => onUpdateCombatNote(entry.id, e.target.value)}
                />
            </div>
        </div>
    );
}

