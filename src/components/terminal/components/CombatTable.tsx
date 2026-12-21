import { useMemo } from 'react';
import { type TmtCharacterEntry } from '../hooks/useTmtStore';
import { charName, getStatValue, openPlayerTerminal } from '../utils/tmtUtils';
import { useCharacterSheetData } from '../../character/hooks/useCharacterSheetData';
import CharacterSheet from '../../character/CharacterSheet';
import TerminalAvatar from './TerminalAvatar';


interface CombatTableProps {
    characters: TmtCharacterEntry[];
    currentTurn: number;
    onOpenEdit: (id: string, type: 'health' | 'mental' | 'willpower') => void;
    onOpenHistory: (id: string, type: 'health' | 'mental' | 'willpower') => void;
    onUpdateCombatNote: (id: string, note: string) => void;
}


export default function CombatTable({
    characters,
    currentTurn,
    onOpenEdit,
    onOpenHistory,
    onUpdateCombatNote
}: CombatTableProps) {
    const otherStatsById = useMemo(() => {
        const map = new Map<string, ReturnType<typeof useCharacterSheetData>['otherStats']>();
        characters.forEach((c) => {
            map.set(c.id, useCharacterSheetData(c.characterData).otherStats);
        });
        return map;
    }, [characters]);



    const renderStatBar = (charId: string, current: number, max: number, type: 'health' | 'mental' | 'willpower') => {
        const percentage = Math.max(0, Math.min(100, (current / (max || 1)) * 100));
        const colorClass = type === 'health' ? 'health' : (type === 'mental' ? 'mental' : 'willpower');


        return (
            <div className="combat-table-stat-cell" onClick={() => onOpenEdit(charId, type)}>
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
                        <th>PVs</th>
                        <th>EQM</th>
                        <th>Voluntad</th>
                        <th>Otros</th>
                        <th>Nota táctica</th>

                        <th className="text-center">Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {characters.map((c, idx) => {
                        const isCurrent = idx === currentTurn;
                        const os = otherStatsById.get(c.id);
                        const displayName = charName(c);

                        return (
                            <tr key={c.id} className={isCurrent ? 'current-turn-row' : ''}>
                                <td className="sticky-col">
                                    <div
                                        className="char-name-wrapper"
                                        onClick={() => openPlayerTerminal(c)}
                                        style={{ cursor: 'pointer' }}
                                        title="Abrir terminal del jugador"
                                    >
                                        <span className={`role-indicator ${c.role}`}>{c.role === 'pj' ? 'P' : 'N'}</span>
                                        <TerminalAvatar
                                            icon={c.characterData.icon}
                                            name={displayName}
                                            className="char-avatar-mini"
                                        />
                                        <span className="char-name-text">{displayName}</span>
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
                                        <CharacterSheet
                                            character={c.characterData}
                                            renderTrigger={(open) => (
                                                <button type="button" className="row-action-btn" onClick={open} title="Ver ficha detallada">📋</button>
                                            )}
                                        />
                                        <button type="button" className="row-action-btn" onClick={() => onOpenHistory(c.id, 'health')} title="Historial PV">❤️</button>
                                        <button type="button" className="row-action-btn" onClick={() => onOpenHistory(c.id, 'mental')} title="Historial EQM">🧠</button>
                                        <button type="button" className="row-action-btn" onClick={() => onOpenHistory(c.id, 'willpower')} title="Historial VLT">✨</button>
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
