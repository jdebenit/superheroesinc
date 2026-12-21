
import { useMemo } from 'react';
import { type TmtCharacterEntry } from '../hooks/useTmtStore';
import { charName, getStatValue, openPlayerTerminal } from '../utils/tmtUtils';
import { useCharacterSheetData } from '../../character/hooks/useCharacterSheetData';
import CharacterSheet from '../../character/CharacterSheet';
import MiniStatCard from './MiniStatCard';
import TerminalAvatar from './TerminalAvatar';

interface CombatCardProps {
    entry: TmtCharacterEntry;
    onOpenEdit: (id: string, type: 'health' | 'mental' | 'willpower') => void;
    onOpenHistory: (id: string, type: 'health' | 'mental' | 'willpower') => void;
    onUpdateCombatNote: (id: string, note: string) => void;
}


export default function CombatCard({ entry, onOpenEdit, onOpenHistory, onUpdateCombatNote }: CombatCardProps) {
    const isNpc = entry.role === 'pnj';
    const displayName = charName(entry);
    const sheetData = useMemo(() => useCharacterSheetData(entry.characterData), [entry.characterData]);
    const os = sheetData.otherStats;

    return (
        <div className={`tmt-combat-card`}>
            <div className="tmt-combat-card-header">
                <TerminalAvatar
                    icon={entry.characterData.icon}
                    name={displayName}
                    className={`tmt-entity-avatar${isNpc ? ' npc' : ''}`}
                    onClick={() => openPlayerTerminal(entry)}
                    title="Abrir terminal del jugador"
                />

                <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <p 
                            className="tmt-combat-card-name" 
                            onClick={() => openPlayerTerminal(entry)} 
                            style={{ cursor: 'pointer' }}
                            title="Abrir terminal del jugador"
                        >{displayName}</p>

                        <div className="row-actions">
                            <CharacterSheet
                                character={entry.characterData}
                                renderTrigger={(open) => (
                                    <button type="button" className="row-action-btn" onClick={open} title="Ver ficha detallada">📋</button>
                                )}
                            />
                            <button type="button" className="row-action-btn" onClick={() => onOpenHistory(entry.id, 'health')} title="Historial PV">❤️</button>
                            <button type="button" className="row-action-btn" onClick={() => onOpenHistory(entry.id, 'mental')} title="Historial EQM">🧠</button>
                            <button type="button" className="row-action-btn" onClick={() => onOpenHistory(entry.id, 'willpower')} title="Historial VLT">✨</button>
                        </div>
                    </div>
                    <span className={`tmt-combat-card-badge ${entry.role}`}>
                        {entry.role.toUpperCase()}
                    </span>
                </div>
            </div>


            <div className="tmt-combat-card-body">
                <MiniStatCard
                    label="PVs"
                    max={entry.maxHealth || 1}
                    current={entry.currentHealth || 0}
                    type="health"
                    onEdit={() => onOpenEdit(entry.id, 'health')}
                    onViewHistory={() => onOpenHistory(entry.id, 'health')}
                />
                <MiniStatCard
                    label="EQM"
                    max={entry.maxMental || 1}
                    current={entry.currentMental || 0}
                    type="mental"
                    onEdit={() => onOpenEdit(entry.id, 'mental')}
                    onViewHistory={() => onOpenHistory(entry.id, 'mental')}
                />
                <MiniStatCard
                    label="VLT"
                    max={entry.maxWillpower || 0}
                    current={entry.currentWillpower || 0}
                    type="willpower"
                    onEdit={() => onOpenEdit(entry.id, 'willpower')}
                    onViewHistory={() => onOpenHistory(entry.id, 'willpower')}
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

