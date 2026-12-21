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
import TerminalAvatar from './TerminalAvatar';


interface CombatTableProps {
    characters: TmtCharacterEntry[];
    currentTurn: number;
    onOpenEdit: (id: string, type: 'health' | 'mental' | 'willpower') => void;
    onOpenHistory: (id: string) => void;
    onUpdateUsedActions: (id: string, count: number) => void;
    onUpdateInitiative: (id: string, value: number, roll?: number) => void;
    onUpdateModifier: (id: string, value: number) => void;
    onToggleVisibility: (id: string) => void;
    onUpdateCombatNote: (id: string, note: string) => void;
    onUpdateForm: (id: string, formId: string) => void;
}


export default function CombatTable({
    characters,
    currentTurn,
    onOpenEdit,
    onOpenHistory,
    onUpdateUsedActions,
    onUpdateInitiative,
    onUpdateModifier,
    onToggleVisibility,
    onUpdateCombatNote,
    onUpdateForm
}: CombatTableProps) {
    const sheetDataById = useMemo(() => {
        const map = new Map<string, ReturnType<typeof computeCharacterSheetData>>();
        characters.forEach((c) => {
            map.set(c.id, computeCharacterSheetData(c.characterData, c.activeFormId || 'base'));
        });
        return map;
    }, [characters]);

    const renderStatBar = (charId: string, current: number, max: number, type: 'health' | 'mental' | 'willpower') => {
        const percentage = Math.max(0, Math.min(100, (current / (max || 1)) * 100));
        const colorClass = type === 'health' ? 'health' : (type === 'mental' ? 'mental' : 'willpower');
        const label = type === 'health' ? 'PV' : (type === 'mental' ? 'EQM' : 'Voluntad');

        return (
            <div
                className="combat-table-stat-cell"
                title={`Clic para editar ${label}`}
                onClick={() => onOpenEdit(charId, type)}
            >
                <div className="combat-table-stat-values">
                    {current} / {max}
                </div>
                <div className="combat-table-bar-bg">
                    <div
                        className={`combat-table-bar-fill ${colorClass}`}
                        style={{ width: `${percentage}%` }}
                    />
                </div>
            </div>
        );
    };

    return (
        <div className="combat-table-container">
            <table className="combat-table">
                <thead>
                    <tr>
                        <th className="sticky-col">Combatiente</th>
                        <th>Iniciativa</th>
                        <th>PVs</th>
                        <th>EQM</th>
                        <th>Voluntad</th>
                        <th>Defensas</th>
                        <th>Nota táctica</th>
                        <th className="text-center">Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {characters.map((c, idx) => {
                        const isCurrent = idx === currentTurn;
                        const sd = sheetDataById.get(c.id);
                        const os = sd?.otherStats;
                        const availableForms = sd?.availableForms || [];
                        const effectiveFormId = sd?.effectiveFormId || 'base';
                        const displayName = charName(c);
                        const maxActions = getAcciones(c);
                        const historyCount = c.history?.length || 0;
                        const initBreakdown = c.roll
                            ? `Base ${getBaseIniciativa(c)} + Tirada ${c.roll}${c.initiativeMod ? ` ${c.initiativeMod > 0 ? '+' : ''}${c.initiativeMod}` : ''}`
                            : `Base ${getBaseIniciativa(c)}`;

                        return (
                            <tr
                                key={c.id}
                                className={`${isCurrent ? 'current-turn-row' : ''} ${c.isHidden ? 'is-hidden-row' : ''}`}
                            >
                                <td className="sticky-col">
                                    <div className="combat-identity-cell">
                                        <span className={`combat-turn-rank${isCurrent ? ' active' : ''}`}>{idx + 1}</span>
                                        <CharacterSheet
                                            character={c.characterData}
                                            initialFormId={effectiveFormId}
                                            renderTrigger={(open) => (
                                                <button
                                                    type="button"
                                                    className="char-name-wrapper char-name-trigger"
                                                    onClick={open}
                                                    title="Abrir ficha detallada"
                                                >
                                                    <span className={`role-indicator ${c.role}`}>{c.role === 'pj' ? 'P' : 'N'}</span>
                                                    <TerminalAvatar
                                                        icon={c.characterData.icon}
                                                        name={displayName}
                                                        className="char-avatar-mini"
                                                    />
                                                    <div className="combat-name-stack">
                                                        <span className="char-name-text">
                                                            {displayName}
                                                            {c.isHidden && <span className="hidden-label"> (Oculto)</span>}
                                                        </span>
                                                    </div>
                                                </button>
                                            )}
                                        />
                                        {availableForms.length > 0 && (
                                            <select
                                                className={`combat-form-select${effectiveFormId !== 'base' ? ' is-transformed' : ''}`}
                                                title="Cambiar forma / transformación activa"
                                                value={effectiveFormId}
                                                onChange={(ev) => onUpdateForm(c.id, ev.target.value)}
                                            >
                                                <option value="base">👤 Base</option>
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
                                        )}
                                        <div
                                            className="tmt-initiative-actions-tracker combat-table-actions-dots"
                                            title="Acciones por asalto (clic para marcar/desmarcar)"
                                        >
                                            {Array.from({ length: maxActions }).map((_, dotIdx) => (
                                                <span
                                                    key={dotIdx}
                                                    className={`tmt-action-dot${(c.usedActions || 0) > dotIdx ? ' used' : ''}`}
                                                    title={`Acción ${dotIdx + 1} de ${maxActions}`}
                                                    onClick={() =>
                                                        onUpdateUsedActions(c.id, (c.usedActions || 0) > dotIdx ? dotIdx : dotIdx + 1)
                                                    }
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </td>

                                <td className="combat-init-cell">
                                    <div className="combat-init-controls" title={initBreakdown}>
                                        <input
                                            type="number"
                                            className="tmt-initiative-input combat-init-input"
                                            value={getIniciativa(c)}
                                            onChange={(ev) => onUpdateInitiative(c.id, parseInt(ev.target.value, 10) || 0)}
                                            aria-label={`Iniciativa de ${displayName}`}
                                        />
                                        <button
                                            type="button"
                                            className="tmt-dice-btn combat-mini-btn"
                                            title={`Tirar 1d100 + Base (${getBaseIniciativa(c)})`}
                                            onClick={() => {
                                                const roll = Math.floor(Math.random() * 100) + 1;
                                                onUpdateInitiative(c.id, getBaseIniciativa(c) + roll, roll);
                                            }}
                                        >
                                            🎲
                                        </button>
                                        <select
                                            className="tmt-initiative-mod-select combat-mod-select"
                                            title="Modificador de iniciativa por estado"
                                            value={c.initiativeMod || 0}
                                            onChange={(ev) => onUpdateModifier(c.id, parseInt(ev.target.value, 10))}
                                        >
                                            {INITIATIVE_MODS.map((m) => (
                                                <option key={m.label} value={m.value}>
                                                    {m.value === 0 ? 'Normal' : `${m.label} (${m.value})`}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </td>

                                <td>
                                    <div className="clickable-cell">
                                        {renderStatBar(c.id, c.currentHealth || 0, c.maxHealth || 1, 'health')}
                                    </div>
                                </td>
                                <td>
                                    <div className="clickable-cell">
                                        {renderStatBar(c.id, c.currentMental || 0, c.maxMental || 1, 'mental')}
                                    </div>
                                </td>
                                <td>
                                    <div className="clickable-cell">
                                        {renderStatBar(c.id, c.currentWillpower || 0, c.maxWillpower || 1, 'willpower')}
                                    </div>
                                </td>

                                <td className="defenses-cell">
                                    <div className="defense-badges">
                                        <span className="def-badge phys" title="Parada Física">PF: {getStatValue(os, "Parada Física")}</span>
                                        <span className="def-badge ment" title="Parada Mental">PM: {getStatValue(os, "Parada Mental")}</span>
                                        <span className="def-badge da-phys" title="D.A. Físico">DAF: {getStatValue(os, "Daño absorbido físico")}</span>
                                        <span className="def-badge da-ment" title="D.A. Mental">DAM: {getStatValue(os, "Daño absorbido mental")}</span>
                                        <span className="def-badge impact" title="Modif. de Impacto">IMP: {getStatValue(os, "Modificador de impacto")}</span>
                                        <span className="def-badge psionic" title="Modif. Psiónico">PSI: {getStatValue(os, "Modificador Psiónico")}</span>
                                    </div>
                                </td>

                                <td className="combat-note-cell">
                                    <input
                                        type="text"
                                        className="tmt-combat-note-input"
                                        placeholder="📝 Nota..."
                                        value={c.combatNote || ''}
                                        onChange={(e) => onUpdateCombatNote(c.id, e.target.value)}
                                        title="Nota táctica rápida"
                                    />
                                </td>

                                <td className="row-actions-cell">
                                    <div className="row-actions">
                                        <button
                                            type="button"
                                            className="row-action-btn"
                                            onClick={() => onOpenHistory(c.id)}
                                            title={`Historial de cambios (${historyCount})`}
                                        >
                                            📜{historyCount > 0 && <span className="action-count-dot">{historyCount}</span>}
                                        </button>
                                        <button
                                            type="button"
                                            className={`row-action-btn${c.isHidden ? ' is-muted' : ''}`}
                                            onClick={() => onToggleVisibility(c.id)}
                                            title={c.isHidden ? 'Oculto para jugadores en TPT (clic para mostrar)' : 'Visible para jugadores en TPT (clic para ocultar)'}
                                        >
                                            {c.isHidden ? '👁️‍🗨️' : '👁️'}
                                        </button>
                                        <button
                                            type="button"
                                            className="row-action-btn"
                                            onClick={() => openPlayerTerminal(c)}
                                            title="Abrir en Tactic Player Terminal (TPT)"
                                        >
                                            🎮
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
