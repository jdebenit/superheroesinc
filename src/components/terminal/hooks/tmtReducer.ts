import { type TmtStore, type TmtGroup, type HistoryEntry } from './tmtTypes';
import { calculateStatChange, extractVitals } from '../utils/tmtLogic';
import { upsertTmtCharacter } from '../utils/tmtStorage';
import { getBaseIniciativa } from '../utils/tmtUtils';

export type TmtStatType = 'health' | 'mental' | 'willpower';

const STAT_FIELD_MAP: Record<TmtStatType, { current: 'currentHealth' | 'currentMental' | 'currentWillpower'; max: 'maxHealth' | 'maxMental' | 'maxWillpower' }> = {
    health: { current: 'currentHealth', max: 'maxHealth' },
    mental: { current: 'currentMental', max: 'maxMental' },
    willpower: { current: 'currentWillpower', max: 'maxWillpower' }
};

export type TmtAction =
    | { type: 'ADD_CHARACTER'; characterData: Record<string, any>; role: 'pj' | 'pnj'; id?: string; groupIds?: string[] }
    | { type: 'REMOVE_CHARACTER'; id: string }
    | { type: 'UPDATE_CHARACTER_ROLE'; id: string; role: 'pj' | 'pnj' }
    | { type: 'UPDATE_CHARACTER_INITIATIVE'; id: string; initiative: number; roll?: number }
    | { type: 'UPDATE_CHARACTER_INITIATIVE_MOD'; id: string; initiativeMod: number }
    | { type: 'UPDATE_CHARACTER_USED_ACTIONS'; id: string; usedActions: number }
    | { type: 'UPDATE_CHARACTER_COMBAT_NOTE'; id: string; note: string }
    | { type: 'UPDATE_CHARACTER_FORM'; id: string; formId: string }
    | { type: 'UPDATE_CHARACTER_STAT'; charId: string; statType: 'health' | 'mental' | 'willpower'; change: number; notes: string }
    | { type: 'DELETE_CHARACTER_HISTORY_ENTRY'; charId: string; entry: HistoryEntry }

    | { type: 'TOGGLE_CHARACTER_GROUP'; characterId: string; groupId: string }
    | { type: 'TOGGLE_CHARACTER_VISIBILITY'; id: string }
    | { type: 'ADD_GROUP'; name: string; color?: string }
    | { type: 'UPDATE_GROUP'; id: string; name: string; color?: string }
    | { type: 'DELETE_GROUP'; id: string }
    | { type: 'UPDATE_ACTIVE_COMBAT_GROUPS'; groupIds: string[] }
    | { type: 'UPDATE_DETAILS'; details: { name: string; description: string; notes: string } }
    | { type: 'UPDATE_COMBAT_STATE'; turn: number; round?: number }
    | { type: 'RESET_ALL_ACTIONS' }
    | { type: 'RESET_COMBAT' }
    | { type: 'RESET_STORE'; emptyStore: TmtStore }
    | { type: 'SET_STORE'; store: TmtStore };

export function tmtReducer(state: TmtStore, action: TmtAction): TmtStore {
    switch (action.type) {
        case 'ADD_CHARACTER': {
            const { characters } = upsertTmtCharacter(
                state.characters,
                action.characterData,
                action.role,
                action.id,
                action.groupIds
            );
            return { ...state, characters };
        }

        case 'REMOVE_CHARACTER':
            return { ...state, characters: state.characters.filter(c => c.id !== action.id) };

        case 'UPDATE_CHARACTER_ROLE':
            return {
                ...state,
                characters: state.characters.map(c => 
                    c.id === action.id ? { ...c, role: action.role } : c
                )
            };

        case 'UPDATE_CHARACTER_INITIATIVE':
            return {
                ...state,
                characters: state.characters.map(c => 
                    c.id === action.id ? { ...c, initiative: action.initiative, roll: action.roll } : c
                )
            };

        case 'UPDATE_CHARACTER_INITIATIVE_MOD':
            return {
                ...state,
                characters: state.characters.map(c => 
                    c.id === action.id ? { ...c, initiativeMod: action.initiativeMod } : c
                )
            };

        case 'UPDATE_CHARACTER_USED_ACTIONS':
            return {
                ...state,
                characters: state.characters.map(c => 
                    c.id === action.id ? { ...c, usedActions: action.usedActions } : c
                )
            };

        case 'UPDATE_CHARACTER_COMBAT_NOTE':
            return {
                ...state,
                characters: state.characters.map(c =>
                    c.id === action.id ? { ...c, combatNote: action.note } : c
                )
            };

        case 'UPDATE_CHARACTER_FORM':
            return {
                ...state,
                characters: state.characters.map((c) => {
                    if (c.id !== action.id) return c;
                    const nextFormId = action.formId || 'base';
                    if ((c.activeFormId || 'base') === nextFormId) return c;

                    const { maxH, maxM, maxV } = extractVitals(c.characterData, nextFormId);
                    const healthDamage = Math.max(0, (c.maxHealth || 0) - (c.currentHealth ?? c.maxHealth ?? 0));
                    const mentalDamage = Math.max(0, (c.maxMental || 0) - (c.currentMental ?? c.maxMental ?? 0));
                    const willpowerSpent = Math.max(0, (c.maxWillpower || 0) - (c.currentWillpower ?? c.maxWillpower ?? 0));

                    const updatedEntry = {
                        ...c,
                        activeFormId: nextFormId,
                        maxHealth: maxH,
                        currentHealth: Math.max(0, maxH - healthDamage),
                        maxMental: maxM,
                        currentMental: Math.max(0, maxM - mentalDamage),
                        maxWillpower: maxV,
                        currentWillpower: Math.max(0, maxV - willpowerSpent),
                    };

                    if (typeof c.roll === 'number') {
                        updatedEntry.initiative = getBaseIniciativa(updatedEntry) + c.roll;
                    }

                    return updatedEntry;
                })
            };

        case 'UPDATE_CHARACTER_STAT':
            return {
                ...state,
                characters: state.characters.map((c) => {
                    if (c.id !== action.charId) return c;
                    const fields = STAT_FIELD_MAP[action.statType];
                    const newValue = calculateStatChange(c[fields.current] || 0, c[fields.max] || 0, action.change);

                    const entry: HistoryEntry = {
                        timestamp: new Date().toISOString(),
                        type: action.statType,
                        change: action.change,
                        newValue,
                        notes: action.notes.trim()
                    };

                    return {
                        ...c,
                        [fields.current]: newValue,
                        history: [entry, ...(c.history || [])]
                    };
                })
            };

        case 'DELETE_CHARACTER_HISTORY_ENTRY':
            return {
                ...state,
                characters: state.characters.map((c) => {
                    if (c.id !== action.charId) return c;
                    const newHistory = (c.history || []).filter(h => h !== action.entry);
                    const fields = action.entry.type in STAT_FIELD_MAP
                        ? STAT_FIELD_MAP[action.entry.type as TmtStatType]
                        : null;

                    if (fields) {
                        const reverseChange = -action.entry.change;
                        return {
                            ...c,
                            [fields.current]: calculateStatChange(c[fields.current] || 0, c[fields.max] || 0, reverseChange),
                            history: newHistory
                        };
                    }

                    return { ...c, history: newHistory };
                })
            };

        case 'TOGGLE_CHARACTER_GROUP':
            return {
                ...state,
                characters: state.characters.map((c) => {
                    if (c.id !== action.characterId) return c;
                    const exists = c.groupIds.includes(action.groupId);
                    return {
                        ...c,
                        groupIds: exists
                            ? c.groupIds.filter(id => id !== action.groupId)
                            : [...c.groupIds, action.groupId]
                    };
                })
            };

        case 'TOGGLE_CHARACTER_VISIBILITY':
            return {
                ...state,
                characters: state.characters.map(c => 
                    c.id === action.id ? { ...c, isHidden: !c.isHidden } : c
                )
            };

        case 'ADD_GROUP': {
            const newGroup: TmtGroup = {
                id: 'grp_' + Date.now().toString(36),
                name: action.name,
                color: action.color
            };
            return { ...state, groups: [...state.groups, newGroup] };
        }

        case 'UPDATE_GROUP':
            return {
                ...state,
                groups: state.groups.map(g => g.id === action.id ? { ...g, name: action.name, color: action.color } : g)
            };

        case 'DELETE_GROUP':
            return {
                ...state,
                groups: state.groups.filter(g => g.id !== action.id),
                characters: state.characters.map(c => ({
                    ...c,
                    groupIds: c.groupIds.filter(gid => gid !== action.id)
                }))
            };

        case 'UPDATE_ACTIVE_COMBAT_GROUPS':
            return { ...state, activeCombatGroupIds: action.groupIds };

        case 'UPDATE_DETAILS':
            return { ...state, details: action.details };

        case 'UPDATE_COMBAT_STATE':
            return { 
                ...state, 
                currentTurn: action.turn, 
                currentRound: action.round !== undefined ? action.round : (state.currentRound || 1) 
            };

        case 'RESET_ALL_ACTIONS':
            return {
                ...state,
                characters: state.characters.map((c) => ({ ...c, usedActions: 0 }))
            };

        case 'RESET_COMBAT':
            return {
                ...state,
                currentTurn: 0,
                currentRound: 1,
                characters: state.characters.map((c) => {
                    const { maxH, maxM, maxV } = extractVitals(c.characterData, 'base');
                    return {
                        ...c,
                        activeFormId: 'base',
                        initiative: undefined,
                        roll: undefined,
                        initiativeMod: 0,
                        usedActions: 0,
                        maxHealth: maxH || c.maxHealth || 0,
                        currentHealth: maxH || c.maxHealth || 0,
                        maxMental: maxM || c.maxMental || 0,
                        currentMental: maxM || c.maxMental || 0,
                        maxWillpower: maxV || c.maxWillpower || 0,
                        currentWillpower: maxV || c.maxWillpower || 0,
                        history: [],
                        combatNote: ''
                    };
                })
            };

        case 'RESET_STORE':
            return action.emptyStore;

        case 'SET_STORE':
            return action.store;

        default:
            return state;
    }
}
