import { describe, it, expect, vi, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseAndRollDice } from '../src/utils/diceLogic';
import {
    extractVitals,
    calculateStatChange,
    calculateAbsorbedDamage,
    getCharacterAbsorption
} from '../src/components/terminal/utils/tmtLogic';
import {
    getBaseIniciativa,
    getIniciativa,
    getAcciones,
    getStatValue
} from '../src/components/terminal/utils/tmtUtils';
import { tmtReducer } from '../src/components/terminal/hooks/tmtReducer';
import { sanitizeStore, isSafeSessionUrl } from '../src/components/terminal/utils/tmtStorage';
import {
    filterWebCatalog,
    countCatalogEntryInSession,
    buildCopyCharacterData,
    type WebCatalogEntry
} from '../src/components/terminal/utils/webCatalog';
import {
    parseComparableNumber,
    selectComparativaColumns,
    type ComparativaColumn
} from '../src/components/terminal/utils/comparativaUtils';
import type { TmtStore, TmtCharacterEntry } from '../src/components/terminal/hooks/tmtTypes';

function createEmptyStore(): TmtStore {
    return {
        meta: { version: '1.0', savedAt: '2026-01-01T00:00:00.000Z', generator: 'test' },
        details: { name: '', description: '', notes: '' },
        characters: [],
        groups: [],
        activeCombatGroupIds: [],
        currentTurn: 0,
        currentRound: 1,
    };
}

function makeEntry(characterData: Record<string, any>, overrides: Partial<TmtCharacterEntry> = {}): TmtCharacterEntry {
    return {
        id: 'char_1',
        role: 'pj',
        addedAt: '2026-01-01T00:00:00.000Z',
        characterData,
        groupIds: [],
        history: [],
        maxHealth: 80,
        currentHealth: 80,
        maxMental: 60,
        currentMental: 60,
        maxWillpower: 50,
        currentWillpower: 50,
        ...overrides,
    };
}

afterEach(() => {
    vi.restoreAllMocks();
});

describe('Lógica de Dados (diceLogic)', () => {
    it('lanza dados simples y con modificadores deterministas', () => {
        vi.spyOn(Math, 'random').mockReturnValue(0.5); // En d10 -> 6, en d100 -> 51
        const simple = parseAndRollDice('1d100');
        expect(simple).toEqual({ total: 51, detail: '[51]' });

        const withPlus = parseAndRollDice('2d10+15');
        expect(withPlus).toEqual({ total: 27, detail: '[6, 6] +15' });

        const withChain = parseAndRollDice(' 2D10 - 5 + 10 ');
        expect(withChain).toEqual({ total: 17, detail: '[6, 6] +5' });

        const withNeg = parseAndRollDice('1d10-4');
        expect(withNeg).toEqual({ total: 2, detail: '[6] -4' });
    });

    it('devuelve null ante cadenas inválidas', () => {
        expect(parseAndRollDice('')).toBeNull();
        expect(parseAndRollDice('d100')).toBeNull();
        expect(parseAndRollDice('hola')).toBeNull();
    });
});

describe('Utilidades de Vitales (tmtLogic)', () => {
    it('extrae vitales desde formato legacy (array de strings)', () => {
        const vitals = extractVitals({
            combatstats: ['Puntos de Vida: 95', 'Equilibrio Mental: 72'],
            attributes: { values: { Voluntad: 64 } },
        });
        expect(vitals).toEqual({ maxH: 95, maxM: 72, maxV: 64 });
    });

    it('extrae vitales desde formato objeto con prioridad a personalizado', () => {
        const vitals = extractVitals({
            combatstats: {
                'Puntos de Vida': { total: 80, personalizado: '110' },
                'Equilibrio Mental': { total: 65 },
            },
            otherstats: { Voluntad: '55' },
        });
        expect(vitals).toEqual({ maxH: 110, maxM: 65, maxV: 55 });
    });

    it('calcula fallbacks por atributos cuando faltan combatstats', () => {
        const normal = extractVitals({
            attributes: { values: { Constitución: 70, Inteligencia: 60, Voluntad: 50 } },
        });
        expect(normal).toEqual({ maxH: 35, maxM: 60, maxV: 50 });

        const superCon = extractVitals({
            attributes: { values: { Constitución: 140, Inteligencia: 80, Voluntad: 90 } },
        });
        // Según tabla oficial de derivedStatsCalculations (CON 131-140 => CON - 30 = 110)
        expect(superCon).toEqual({ maxH: 110, maxM: 80, maxV: 90 });
    });

    it('aplica modPerLevel y StatBreakdown en extractVitals', () => {
        const leveled = extractVitals({
            level: 3,
            attributes: { values: { Constitución: 80, Inteligencia: 60, Voluntad: 50 } },
            modPerLevel: {
                '2': { combatstats: { 'Puntos de Vida': 10 } },
                '3': { combatstats: { 'Puntos de Vida': 5 } },
            },
        });
        expect(leveled).toEqual({ maxH: 55, maxM: 60, maxV: 50 });

        const breakdownVol = extractVitals({
            combatstats: { 'Puntos de Vida': { total: 75 } },
            otherstats: { Voluntad: { total: 40, personalizado: '52' } },
        });
        expect(breakdownVol.maxV).toBe(52);
    });

    it('limita cambios de estado entre 0 y el máximo con calculateStatChange', () => {
        expect(calculateStatChange(50, 80, -20)).toBe(30);
        expect(calculateStatChange(10, 80, -30)).toBe(0);
        expect(calculateStatChange(70, 80, 25)).toBe(80);
    });

    it('calcula daño absorbido con modos Normal (x1), Mitad (/2), Un tercio (/3 cortante) e Ignorar (0)', () => {
        expect(calculateAbsorbedDamage(85, 30, 'full', 'DAF')).toMatchObject({
            effectiveAbsorption: 30,
            netDamage: 55,
            delta: -55,
        });
        expect(calculateAbsorbedDamage(85, 30, 'half', 'DAF')).toMatchObject({
            effectiveAbsorption: 15,
            netDamage: 70,
            delta: -70,
        });
        // Armas cortantes: DA reducida a un tercio (floor(35 / 3) = 11)
        const slashing = calculateAbsorbedDamage(50, 35, 'third', 'DAF');
        expect(slashing).toMatchObject({
            effectiveAbsorption: 11,
            netDamage: 39,
            delta: -39,
        });
        expect(slashing.autoNote).toContain('1/3 cortante');

        expect(calculateAbsorbedDamage(40, 30, 'ignore', 'DAM')).toMatchObject({
            effectiveAbsorption: 0,
            netDamage: 40,
            delta: -40,
        });

        // Absorción total (0 daño)
        expect(calculateAbsorbedDamage(20, 30, 'full', 'DAF')).toMatchObject({
            netDamage: 0,
            delta: 0,
        });
    });

    it('obtiene DAF y DAM desde CharacterSheetData y devuelve null para Voluntad', () => {
        const tank = {
            otherstats: {
                'Daño absorbido físico': '100',
                'Daño absorbido mental': { total: 20, personalizado: '40' },
            },
        };
        expect(getCharacterAbsorption(tank, 'health')).toEqual({ value: 100, label: 'DAF' });
        expect(getCharacterAbsorption(tank, 'mental')).toEqual({ value: 40, label: 'DAM' });
        expect(getCharacterAbsorption(tank, 'willpower')).toBeNull();
    });
});

describe('Cálculos de Terminal (tmtUtils)', () => {
    it('calcula iniciativa base con array, objeto y fallback de atributos (incluyendo INT >= 121)', () => {
        expect(
            getBaseIniciativa(makeEntry({ combatstats: ['Iniciativa y Reflejos: 42'] }))
        ).toBe(42);

        expect(
            getBaseIniciativa(makeEntry({ combatstats: { 'Iniciativa y Reflejos': { total: 35, personalizado: '48' } } }))
        ).toBe(48);

        // Fallback (AGI + PER) / 4 = (60 + 80) / 4 = 35
        expect(
            getBaseIniciativa(makeEntry({ attributes: { values: { Agilidad: 60, Percepción: 80, Inteligencia: 70 } } }))
        ).toBe(35);

        // Fallback con INT >= 121 sustituyendo al menor entre AGI y PER: (140 + 80) / 4 = 55
        expect(
            getBaseIniciativa(makeEntry({ attributes: { values: { Agilidad: 60, Percepción: 80, Inteligencia: 140 } } }))
        ).toBe(55);
    });

    it('aplica modificadores de iniciativa en getIniciativa', () => {
        const entry = makeEntry({}, { initiative: 85, initiativeMod: -30 });
        expect(getIniciativa(entry)).toBe(55);
    });

    it('determina acciones por asalto según tabla de Agilidad o combatstats', () => {
        expect(getAcciones(makeEntry({ combatstats: ['Acciones por asalto: 4'] }))).toBe(4);
        expect(getAcciones(makeEntry({ combatstats: { 'Acciones por asalto': { total: 3, personalizado: '5' } } }))).toBe(5);
        expect(getAcciones(makeEntry({ attributes: { values: { Agilidad: 70 } } }))).toBe(1);
        expect(getAcciones(makeEntry({ attributes: { values: { Agilidad: 85 } } }))).toBe(2);
        expect(getAcciones(makeEntry({ attributes: { values: { Agilidad: 120 } } }))).toBe(3);
        expect(getAcciones(makeEntry({ attributes: { values: { Agilidad: 160 } } }))).toBe(4);
        expect(getAcciones(makeEntry({ attributes: { values: { Agilidad: 195 } } }))).toBe(5);
        expect(getAcciones(makeEntry({ attributes: { values: { Agilidad: 200 } } }))).toBe(6);
    });

    it('extrae estadísticas ignorando acentos y signos con getStatValue', () => {
        expect(getStatValue(['Daño Absorbido Físico: 40'], 'Dano Absorbido Fisico')).toBe('40');
        expect(
            getStatValue({ 'Iniciativa y Reflejos': { total: 30, personalizado: '45' } }, 'iniciativa y reflejos')
        ).toBe('45');
        expect(getStatValue({ Fuerza: 80 }, 'Inexistente')).toBe('-');
        expect(getStatValue([{ label: 'Parada Fisica', value: '62%' }], 'Parada Física')).toBe('62%');
        expect(getStatValue(null, 'Fuerza')).toBe('-');
    });
});

describe('Reducer de Tactic Master Terminal (tmtReducer)', () => {
    it('añade, deduplica por rol+nombre y elimina personajes', () => {
        let state = createEmptyStore();
        state = tmtReducer(state, {
            type: 'ADD_CHARACTER',
            id: 'c1',
            role: 'pj',
            characterData: { name: 'Euroman', combatstats: { 'Puntos de Vida': 100, 'Equilibrio Mental': 70 } },
        });
        expect(state.characters).toHaveLength(1);
        expect(state.characters[0].maxHealth).toBe(100);

        // Añadir a grupo y luego re-añadir mismo PJ -> actualiza conservando groupIds
        state = tmtReducer(state, { type: 'TOGGLE_CHARACTER_GROUP', characterId: 'c1', groupId: 'g1' });
        state = tmtReducer(state, {
            type: 'ADD_CHARACTER',
            id: 'c1_updated',
            role: 'pj',
            characterData: { name: 'Euroman', combatstats: { 'Puntos de Vida': 120, 'Equilibrio Mental': 70 } },
        });
        expect(state.characters).toHaveLength(1);
        expect(state.characters[0].maxHealth).toBe(120);
        expect(state.characters[0].groupIds).toEqual(['g1']);

        // Eliminar personaje
        state = tmtReducer(state, { type: 'REMOVE_CHARACTER', id: 'c1_updated' });
        expect(state.characters).toHaveLength(0);

        // Si no se pasa id explícito al actualizar un personaje existente, conserva el id original
        state = tmtReducer(state, {
            type: 'ADD_CHARACTER',
            id: 'keep_id',
            role: 'pj',
            characterData: { name: 'Vértigo', combatstats: { 'Puntos de Vida': 60 } },
        });
        state = tmtReducer(state, {
            type: 'ADD_CHARACTER',
            role: 'pj',
            characterData: { name: 'Vértigo', combatstats: { 'Puntos de Vida': 75 } },
        });
        expect(state.characters).toHaveLength(1);
        expect(state.characters[0].id).toBe('keep_id');
        expect(state.characters[0].maxHealth).toBe(75);
    });

    it('actualiza salud/mental/voluntad, registra historial y revierte al borrar entrada', () => {
        let state = createEmptyStore();
        state = tmtReducer(state, {
            type: 'ADD_CHARACTER',
            id: 'c1',
            role: 'pj',
            characterData: {
                name: 'Sombra',
                combatstats: { 'Puntos de Vida': 80, 'Equilibrio Mental': 60 },
                attributes: { values: { Voluntad: 50 } },
            },
        });

        state = tmtReducer(state, {
            type: 'UPDATE_CHARACTER_STAT',
            charId: 'c1',
            statType: 'health',
            change: -25,
            notes: '  Rayo láser  ',
        });
        expect(state.characters[0].currentHealth).toBe(55);
        const history = state.characters[0].history ?? [];
        expect(history).toHaveLength(1);
        expect(history[0].notes).toBe('Rayo láser');

        // Revertir entrada del historial
        const entryToDelete = history[0];
        state = tmtReducer(state, {
            type: 'DELETE_CHARACTER_HISTORY_ENTRY',
            charId: 'c1',
            entry: entryToDelete,
        });
        expect(state.characters[0].currentHealth).toBe(80);
        expect(state.characters[0].history).toHaveLength(0);
    });

    it('gestiona grupos, visibilidad, turno/ronda y reseteo de acciones', () => {
        let state = createEmptyStore();
        state = tmtReducer(state, { type: 'ADD_GROUP', name: 'Euroforce', color: '#c41e3a' });
        const groupId = state.groups[0].id;

        state = tmtReducer(state, {
            type: 'ADD_CHARACTER',
            id: 'c1',
            role: 'pj',
            characterData: { name: 'Primaria' },
        });
        state = tmtReducer(state, { type: 'TOGGLE_CHARACTER_GROUP', characterId: 'c1', groupId });
        state = tmtReducer(state, { type: 'TOGGLE_CHARACTER_VISIBILITY', id: 'c1' });
        state = tmtReducer(state, { type: 'UPDATE_CHARACTER_USED_ACTIONS', id: 'c1', usedActions: 2 });
        state = tmtReducer(state, { type: 'UPDATE_COMBAT_STATE', turn: 1, round: 3 });

        expect(state.characters[0].groupIds).toEqual([groupId]);
        expect(state.characters[0].isHidden).toBe(true);
        expect(state.characters[0].usedActions).toBe(2);
        expect(state.currentTurn).toBe(1);
        expect(state.currentRound).toBe(3);

        // Resetear acciones
        state = tmtReducer(state, { type: 'RESET_ALL_ACTIONS' });
        expect(state.characters[0].usedActions).toBe(0);

        // Borrar grupo limpia también groupIds en los personajes
        state = tmtReducer(state, { type: 'DELETE_GROUP', id: groupId });
        expect(state.groups).toHaveLength(0);
        expect(state.characters[0].groupIds).toEqual([]);
    });

    it('permite editar grupos, asignar grupo al importar y guardar notas tácticas por combatiente', () => {
        let state = createEmptyStore();
        state = tmtReducer(state, { type: 'ADD_GROUP', name: 'Escena 1', color: '#ef4444' });
        const groupId = state.groups[0].id;

        state = tmtReducer(state, { type: 'UPDATE_GROUP', id: groupId, name: 'Plaza Barmaley', color: '#3b82f6' });
        expect(state.groups[0]).toMatchObject({ name: 'Plaza Barmaley', color: '#3b82f6' });

        state = tmtReducer(state, {
            type: 'ADD_CHARACTER',
            id: 'soldado-1',
            role: 'pnj',
            groupIds: [groupId],
            characterData: { name: 'Soldado' },
        });
        expect(state.characters[0].groupIds).toEqual([groupId]);

        state = tmtReducer(state, {
            type: 'UPDATE_CHARACTER_COMBAT_NOTE',
            id: 'soldado-1',
            note: 'Cubierto tras escombros (-20)',
        });
        expect(state.characters[0].combatNote).toBe('Cubierto tras escombros (-20)');
    });

    it('reinicia el combate con RESET_COMBAT conservando personajes, grupos y detalles', () => {
        let state = createEmptyStore();
        state = tmtReducer(state, {
            type: 'UPDATE_DETAILS',
            details: { name: 'Hijos del Eje', description: 'Stalingrado', notes: 'Notas GM' }
        });
        state = tmtReducer(state, { type: 'ADD_GROUP', name: 'Blitzkrieg', color: '#ef4444' });
        const groupId = state.groups[0].id;
        state = tmtReducer(state, {
            type: 'ADD_CHARACTER',
            id: 'drache',
            role: 'pj',
            groupIds: [groupId],
            characterData: {
                name: 'Drache',
                combatstats: { 'Puntos de Vida': 100, 'Equilibrio Mental': 70 },
                attributes: { values: { Voluntad: 60 } },
            },
        });
        state = tmtReducer(state, { type: 'UPDATE_CHARACTER_STAT', charId: 'drache', statType: 'health', change: -40, notes: 'T-34' });
        state = tmtReducer(state, { type: 'UPDATE_CHARACTER_INITIATIVE', id: 'drache', initiative: 95, roll: 55 });
        state = tmtReducer(state, { type: 'UPDATE_CHARACTER_USED_ACTIONS', id: 'drache', usedActions: 2 });
        state = tmtReducer(state, { type: 'UPDATE_CHARACTER_COMBAT_NOTE', id: 'drache', note: 'Aturdido' });
        state = tmtReducer(state, { type: 'UPDATE_COMBAT_STATE', turn: 2, round: 4 });

        state = tmtReducer(state, { type: 'RESET_COMBAT' });

        expect(state.currentTurn).toBe(0);
        expect(state.currentRound).toBe(1);
        expect(state.details?.name).toBe('Hijos del Eje');
        expect(state.groups).toHaveLength(1);
        expect(state.characters).toHaveLength(1);
        expect(state.characters[0]).toMatchObject({
            id: 'drache',
            groupIds: [groupId],
            activeFormId: 'base',
            currentHealth: 100,
            currentMental: 70,
            currentWillpower: 60,
            usedActions: 0,
            initiative: undefined,
            roll: undefined,
            initiativeMod: 0,
            history: [],
            combatNote: '',
        });
    });

    it('cambia de forma activa con UPDATE_CHARACTER_FORM preservando daño recibido y recalculando vitales', () => {
        let state = createEmptyStore();
        state = tmtReducer(state, {
            type: 'ADD_CHARACTER',
            id: 'hero-armor',
            role: 'pj',
            characterData: {
                name: 'Coloso',
                attributes: {
                    values: {
                        Fuerza: 60,
                        Constitución: 80,
                        Agilidad: 60,
                        Inteligencia: 50,
                        Percepción: 50,
                        Apariencia: 50,
                        Voluntad: 50,
                    },
                },
                powers: {
                    selected: [{ id: 'blindaje_natural', rank: 1 }],
                },
            },
        });

        const baseMaxH = state.characters[0].maxHealth || 0;
        expect(baseMaxH).toBe(40); // CON 80 -> 40 PV

        // Recibe 15 de daño en forma base -> 25/40
        state = tmtReducer(state, {
            type: 'UPDATE_CHARACTER_STAT',
            charId: 'hero-armor',
            statType: 'health',
            change: -15,
            notes: 'Golpe',
        });
        expect(state.characters[0].currentHealth).toBe(25);

        // Activa Blindaje Natural (aumenta CON +60 -> CON 140 -> 110 PV)
        state = tmtReducer(state, {
            type: 'UPDATE_CHARACTER_FORM',
            id: 'hero-armor',
            formId: 'blindaje_natural',
        });

        expect(state.characters[0].activeFormId).toBe('blindaje_natural');
        expect(state.characters[0].maxHealth).toBeGreaterThan(baseMaxH);
        // Preserva los 15 puntos de daño recibidos
        expect(state.characters[0].currentHealth).toBe((state.characters[0].maxHealth || 0) - 15);
        // DAF proyectado en la forma transformada es mayor que en base
        const baseDaf = getCharacterAbsorption(state.characters[0].characterData, 'health', 'base')?.value || 0;
        const formDaf = getCharacterAbsorption(state.characters[0].characterData, 'health', 'blindaje_natural')?.value || 0;
        expect(formDaf).toBeGreaterThan(baseDaf);

        // Volver a forma base conserva el mismo daño (15 -> 25/40)
        state = tmtReducer(state, {
            type: 'UPDATE_CHARACTER_FORM',
            id: 'hero-armor',
            formId: 'base',
        });
        expect(state.characters[0].activeFormId).toBe('base');
        expect(state.characters[0].maxHealth).toBe(40);
        expect(state.characters[0].currentHealth).toBe(25);
    });

    it('migra techModules antiguos ({ installed }, { items }, techmodules) al formato final de array al sanitizar', () => {
        const legacyStore = {
            meta: { version: '0.1.0', savedAt: '2025-01-01', generator: 'SHI-TMT' },
            characters: [
                {
                    id: 'legacy-1',
                    role: 'pj',
                    characterData: {
                        name: 'Cyborg Viejo',
                        techModules: {
                            installed: [
                                { id: 'sensores', name: 'Sensores', location: 'Cabeza', cost: 2 }
                            ]
                        },
                        transformations: [
                            {
                                name: 'Forma Blindada',
                                techmodules: {
                                    items: [{ definitionId: 'camuflaje', name: 'Camuflaje', pcCost: 3 }]
                                }
                            }
                        ]
                    }
                }
            ]
        };

        const sanitized = sanitizeStore(legacyStore);
        const charData = sanitized.characters[0].characterData;

        expect(Array.isArray(charData.techModules)).toBe(true);
        expect(charData.techModules).toHaveLength(1);
        expect(charData.techModules[0]).toMatchObject({
            definitionId: 'sensores',
            name: 'Sensores',
            location: 'Cabeza',
            pcCost: 2
        });
        expect(charData.techmodules).toBeUndefined();

        const formData = charData.transformations[0];
        expect(Array.isArray(formData.techModules)).toBe(true);
        expect(formData.techModules[0]).toMatchObject({
            definitionId: 'camuflaje',
            name: 'Camuflaje',
            pcCost: 3
        });
        expect(formData.techmodules).toBeUndefined();
    });
});

describe('Catálogo Web para TMT (webCatalog)', () => {
    const sampleCatalog: WebCatalogEntry[] = [
        {
            id: 'arkham',
            name: 'Amalgama',
            alias: 'Arkham',
            category: 'personaje',
            description: 'Mago alterado',
            tags: ['Villano'],
            groups: ['sindicato'],
            characterData: { name: 'Amalgama', alias: 'Arkham' },
        },
        {
            id: 'agente-de-policia',
            name: 'Agente de Policía',
            category: 'generico',
            tags: ['Genérico'],
            characterData: { name: 'Agente de Policía' },
        },
        {
            id: 'leon-rojo',
            name: 'León Rojo',
            category: 'criatura',
            description: 'Artefacto mágico con forma de león',
            characterData: { name: 'León Rojo' },
        },
    ];

    it('filtra por categoría y por texto ignorando acentos', () => {
        expect(filterWebCatalog(sampleCatalog, '', 'all')).toHaveLength(3);
        expect(filterWebCatalog(sampleCatalog, '', 'criatura').map(e => e.id)).toEqual(['leon-rojo']);
        expect(filterWebCatalog(sampleCatalog, 'policia', 'all').map(e => e.id)).toEqual(['agente-de-policia']);
        expect(filterWebCatalog(sampleCatalog, 'arkham', 'personaje').map(e => e.id)).toEqual(['arkham']);
        expect(filterWebCatalog(sampleCatalog, 'magico', 'all').map(e => e.id)).toEqual(['leon-rojo']);
    });

    it('cuenta apariciones en sesión y genera copias numeradas sin sobreescribir', () => {
        const entry = sampleCatalog[1]; // Agente de Policía
        const session = [
            makeEntry({ name: 'Agente de Policía' }, { id: 'p1', role: 'pnj' }),
            makeEntry({ name: 'Agente de Policía #2' }, { id: 'p2', role: 'pnj' }),
            makeEntry({ name: 'Agente de Policía' }, { id: 'p3', role: 'pj' }),
        ];

        expect(countCatalogEntryInSession(entry, session, 'pnj')).toBe(2);
        expect(countCatalogEntryInSession(entry, session, 'pj')).toBe(1);

        const copy = buildCopyCharacterData(entry, session, 'pnj');
        expect(copy.name).toBe('Agente de Policía #3');
    });

    it('valida rutas seguras de sesión TMT (?session=) y sanitiza el JSON real de Hijos del Eje', () => {
        expect(isSafeSessionUrl('/aventuras/tmt/hijos-del-eje.json')).toBe(true);
        expect(isSafeSessionUrl('https://evil.example/session.json')).toBe(false);
        expect(isSafeSessionUrl('//evil.example/session.json')).toBe(false);
        expect(isSafeSessionUrl('/aventuras/../secret.json')).toBe(false);
        expect(isSafeSessionUrl('/aventuras/tmt/hijos-del-eje.html')).toBe(false);
        expect(isSafeSessionUrl('')).toBe(false);

        const raw = readFileSync(resolve('public/aventuras/tmt/hijos-del-eje.json'), 'utf-8');
        const sanitized = sanitizeStore(JSON.parse(raw));
        expect(sanitized.characters.length).toBeGreaterThan(0);
        expect(sanitized.details?.name).toBeTruthy();
    });
});

describe('Utilidades de Comparativa (comparativaUtils)', () => {
    it('parsea valores numéricos de stats, porcentajes y rangos entre paréntesis', () => {
        expect(parseComparableNumber('135%')).toBe(135);
        expect(parseComparableNumber('140')).toBe(140);
        expect(parseComparableNumber('+20')).toBe(20);
        expect(parseComparableNumber('Elevado (41)')).toBe(41);
        expect(parseComparableNumber('-')).toBeNull();
        expect(parseComparableNumber('✓')).toBeNull();
    });

    it('selecciona columnas por preset o por búsqueda global ignorando acentos', () => {
        const cols: ComparativaColumn[] = [
            { id: 'attributes:Percepción', section: 'attributes', label: 'Percepción', shortLabel: 'PER' },
            { id: 'combat:Puntos de Vida', section: 'combat', label: 'Puntos de Vida' },
            { id: 'other:Parada Fisica', section: 'other', label: 'Parada Fisica' },
            { id: 'skills:Mecánica', section: 'skills', label: 'Mecánica' },
            { id: 'powers:Teleportación', section: 'powers', label: 'Teleportación' },
        ];

        expect(selectComparativaColumns(cols, 'combate', [], '').map((c) => c.id)).toEqual([
            'combat:Puntos de Vida',
            'other:Parada Fisica',
        ]);
        expect(selectComparativaColumns(cols, 'pasivas', [], '').map((c) => c.id)).toEqual([
            'attributes:Percepción',
        ]);
        expect(selectComparativaColumns(cols, 'poderes', [], '').map((c) => c.id)).toEqual([
            'powers:Teleportación',
        ]);
        // La búsqueda busca en todas las secciones aunque el preset activo sea 'combate'
        expect(selectComparativaColumns(cols, 'combate', [], 'mecanica').map((c) => c.id)).toEqual([
            'skills:Mecánica',
        ]);
    });
});
