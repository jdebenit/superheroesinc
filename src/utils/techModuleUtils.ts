import type { TechModule } from '../types/character';

/**
 * Extrae el array crudo de módulos tecnológicos desde cualquier formato soportado:
 * - Array actual (`techModules: TechModule[]`)
 * - Objetos legacy (`{ installed: [...] }`, `{ items: [...] }`)
 * - Clave legacy en minúsculas (`techmodules: { items: [...] }` o `techmodules: [...]`)
 */
export function extractRawTechModules(raw: unknown, legacyLower?: unknown): unknown[] {
    if (Array.isArray(raw)) return raw;
    if (raw && typeof raw === 'object') {
        const obj = raw as Record<string, unknown>;
        if (Array.isArray(obj.installed)) return obj.installed;
        if (Array.isArray(obj.items)) return obj.items;
    }
    if (Array.isArray(legacyLower)) return legacyLower;
    if (legacyLower && typeof legacyLower === 'object') {
        const legacyObj = legacyLower as Record<string, unknown>;
        if (Array.isArray(legacyObj.items)) return legacyObj.items;
        if (Array.isArray(legacyObj.installed)) return legacyObj.installed;
    }
    return [];
}

/**
 * Normaliza cualquier formato de módulos tecnológicos al esquema final `TechModule[]`.
 */
export function normalizeTechModules(raw: unknown, legacyLower?: unknown): TechModule[] {
    return extractRawTechModules(raw, legacyLower)
        .filter((tm): tm is Record<string, unknown> => Boolean(tm && typeof tm === 'object'))
        .map((tm, idx) => {
            const idStr = typeof tm.id === 'string' ? tm.id : '';
            const defIdStr = typeof tm.definitionId === 'string' ? tm.definitionId : '';
            const nameStr = typeof tm.name === 'string' ? tm.name : '';
            const locationStr = typeof tm.location === 'string' ? tm.location : '';
            const notesStr = typeof tm.notes === 'string' ? tm.notes : '';

            return {
                id:
                    idStr ||
                    `tm_${idx}_${(defIdStr || nameStr || 'mod')
                        .toLowerCase()
                        .replace(/[^a-z0-9]/g, '')}`,
                definitionId: defIdStr || idStr,
                name: nameStr,
                location: locationStr,
                notes: notesStr,
                pcCost:
                    typeof tm.pcCost === 'number'
                        ? tm.pcCost
                        : typeof tm.cost === 'number'
                          ? tm.cost
                          : 0,
            };
        });
}
