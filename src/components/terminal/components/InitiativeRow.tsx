
import { type TmtCharacterEntry } from '../hooks/useTmtStore';
import { charName, getBaseIniciativa, getIniciativa, getAcciones, INITIATIVE_MODS, openPlayerTerminal } from '../utils/tmtUtils';
import CharacterSheet from '../../character/CharacterSheet';
import TerminalAvatar from './TerminalAvatar';


interface InitiativeRowProps {
    entry: TmtCharacterEntry;
    index: number;
    isCurrent: boolean;
    onUpdateUsedActions: (id: string, count: number) => void;
    onUpdateCombatNote: (id: string, note: string) => void;
    onOpenEdit: (id: string, type: 'health' | 'mental' | 'willpower') => void;
    onOpenHistory: (id: string, type: 'health' | 'mental' | 'willpower') => void;

    onUpdateInitiative: (id: string, value: number, roll?: number) => void;
    onUpdateModifier: (id: string, value: number) => void;
    onToggleVisibility: (id: string) => void;
}

export default function InitiativeRow({
    entry,
    index,
    isCurrent,
    onUpdateUsedActions,
    onUpdateCombatNote,
    onOpenEdit,
    onOpenHistory,
    onUpdateInitiative,
    onUpdateModifier,
    onToggleVisibility
}: InitiativeRowProps) {
    const isNpc = entry.role === 'pnj';
    const displayName = charName(entry);

    return (
        <div className={`tmt-initiative-row${isCurrent ? ' current' : ''} ${entry.isHidden ? 'is-hidden-dm' : ''}`}>
            <span className="tmt-initiative-rank">{index + 1}</span>
            <div className="tmt-initiative-main-info">
                <TerminalAvatar
                    icon={entry.characterData.icon}
                    name={displayName}
                    className={`tmt-entity-avatar tmt-avatar-mini${isNpc ? ' npc' : ''}`}
                    onClick={() => openPlayerTerminal(entry)}
                    title="Abrir terminal del jugador"
                />
                <div className="tmt-initiative-identity">
                    <div className="tmt-initiative-name">{displayName} {entry.isHidden && <span className="hidden-label">(Oculto)</span>}</div>
                    <div className="tmt-initiative-actions-tracker" title="Acciones por asalto (clic para marcar/desmarcar)">
                        {Array.from({ length: getAcciones(entry) }).map((_, idx) => (
                            <span 
                                key={idx} 
                                className={`tmt-action-dot${(entry.usedActions || 0) > idx ? ' used' : ''}`} 
                                title={`Acción ${idx + 1} de ${getAcciones(entry)}`}
                                onClick={() => onUpdateUsedActions(entry.id, (entry.usedActions || 0) > idx ? idx : idx + 1)} 
                            />
                        ))}
                    </div>
                    <input
                        type="text"
                        className="tmt-combat-note-input"
                        placeholder="📝 Nota táctica..."
                        value={entry.combatNote || ''}
                        onChange={(e) => onUpdateCombatNote(entry.id, e.target.value)}
                        title="Nota táctica rápida (cobertura, estado, recordatorios)"
                    />
                </div>
                <div className="tmt-entity-vitals">
                    <div
                        className="tmt-vital-badge health"
                        title="Puntos de Vida · Clic: editar | Doble clic: historial"
                        onClick={() => onOpenEdit(entry.id, 'health')}
                        onDoubleClick={() => onOpenHistory(entry.id, 'health')}
                    >
                        <span className="label">PV</span> <span className="value">{entry.currentHealth}/{entry.maxHealth}</span>
                    </div>
                    <div
                        className="tmt-vital-badge mental"
                        title="Equilibrio Mental · Clic: editar | Doble clic: historial"
                        onClick={() => onOpenEdit(entry.id, 'mental')}
                        onDoubleClick={() => onOpenHistory(entry.id, 'mental')}
                    >
                        <span className="label">EQM</span> <span className="value">{entry.currentMental}/{entry.maxMental}</span>
                    </div>
                    <div
                        className="tmt-vital-badge willpower"
                        title="Voluntad · Clic: editar | Doble clic: historial"
                        onClick={() => onOpenEdit(entry.id, 'willpower')}
                        onDoubleClick={() => onOpenHistory(entry.id, 'willpower')}
                    >
                        <span className="label">VLT</span> <span className="value">{entry.currentWillpower}/{entry.maxWillpower}</span>
                    </div>

                </div>
            </div>
            <div className="tmt-initiative-edit-wrap">
                {entry.roll && (
                    <span className="tmt-initiative-breakdown">
                        ({getBaseIniciativa(entry)} + {entry.roll}
                        {entry.initiativeMod ? ` ${entry.initiativeMod > 0 ? '+' : ''}${entry.initiativeMod}` : ''})
                    </span>
                )}
                
                <CharacterSheet
                    character={entry.characterData}
                    renderTrigger={(open) => (
                        <button
                            type="button"
                            className="tmt-dice-btn"
                            title="Ver ficha detallada"
                            onClick={open}
                        >
                            📋
                        </button>
                    )}
                />

                <button
                    className="tmt-dice-btn"
                    title="Lanzar iniciativa individual"
                    onClick={() => {
                        const roll = Math.floor(Math.random() * 100) + 1;
                        onUpdateInitiative(entry.id, getBaseIniciativa(entry) + roll, roll);
                    }}
                >
                    🎲
                </button>

                <button 
                    className={`tmt-visibility-btn ${entry.isHidden ? 'hidden' : 'visible'}`}
                    onClick={() => onToggleVisibility(entry.id)}
                    title={entry.isHidden ? 'Oculto para jugadores' : 'Visible para jugadores'}
                >
                    {entry.isHidden ? '👁️‍🗨️' : '👁️'}
                </button>

                <select 
                    className="tmt-initiative-mod-select"
                    title="Modificador de iniciativa por estado"
                    value={entry.initiativeMod || 0}
                    onChange={(ev) => onUpdateModifier(entry.id, parseInt(ev.target.value))}
                >
                    {INITIATIVE_MODS.map(m => (
                        <option key={m.label} value={m.value}>{m.label}</option>
                    ))}
                </select>
                <span className="tmt-initiative-icon">⚡</span>
                <input 
                    type="number" 
                    className="tmt-initiative-input" 
                    value={getIniciativa(entry)} 
                    onChange={(ev) => onUpdateInitiative(entry.id, parseInt(ev.target.value) || 0)} 
                />
            </div>
        </div>
    );
}
