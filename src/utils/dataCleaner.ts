/**
 * Utility to calculate the difference between an object and a default template,
 * effectively removing all "default" values (null, undefined, empty strings, or matching values).
 * 
 * Also provides a merge function to restore the full object from a sparse/clean version.
 */

// Basic primitive check
const isPrimitive = (val: unknown): boolean => {
    return val === null || (typeof val !== 'object' && typeof val !== 'function');
};

const isEmpty = (val: unknown): boolean => {
    if (val === null || val === undefined) return true;
    if (typeof val === 'string' && val.trim() === '') return true;
    if (Array.isArray(val) && val.length === 0) return true;
    if (typeof val === 'object' && Object.keys(val as Record<string, unknown>).length === 0) return true;
    return false;
};

/**
 * Returns a new object containing only properties from `current` that differ from `defaultObj`.
 * Properties missing in `current` compared to `defaultObj` are ignored (treated as default).
 */
export const calculateDiff = (current: unknown, defaultObj: unknown): unknown => {
    // Case 0: Primitives
    if (isPrimitive(current) || isPrimitive(defaultObj)) {
        if (current === defaultObj) return undefined;
        if (isEmpty(current) && isEmpty(defaultObj)) return undefined;
        return current;
    }

    // Case 1: Arrays
    if (Array.isArray(current)) {
        if (Array.isArray(defaultObj) && JSON.stringify(current) === JSON.stringify(defaultObj)) return undefined;
        if (current.length === 0 && (!Array.isArray(defaultObj) || defaultObj.length === 0)) return undefined;
        return current;
    }

    // Case 2: Objects
    const currentRecord = current as Record<string, unknown>;
    const defaultRecord = (defaultObj && typeof defaultObj === 'object' ? defaultObj : undefined) as Record<string, unknown> | undefined;
    const diff: Record<string, unknown> = {};
    let hasDiff = false;

    for (const key of Object.keys(currentRecord)) {
        const currentVal = currentRecord[key];
        const defaultVal = defaultRecord ? defaultRecord[key] : undefined;

        const result = calculateDiff(currentVal, defaultVal);

        if (result !== undefined) {
            diff[key] = result;
            hasDiff = true;
        }
    }

    return hasDiff ? diff : undefined;
};

/**
 * Deep merges a sparse object (saved data) into a full default object.
 * This ensures all missing keys in the saved data are filled with defaults.
 */
export const mergeWithDefaults = <T>(sparse: unknown, defaultObj: T): T => {
    if (sparse === null || sparse === undefined) return deepClone(defaultObj);

    if (isPrimitive(defaultObj)) {
        return sparse as T;
    }

    if (Array.isArray(defaultObj)) {
        return (Array.isArray(sparse) ? sparse : defaultObj) as T;
    }

    if (typeof defaultObj === 'object' && defaultObj !== null && typeof sparse === 'object' && sparse !== null) {
        const merged = deepClone(defaultObj) as Record<string, unknown>;
        const sparseRecord = sparse as Record<string, unknown>;

        for (const key of Object.keys(sparseRecord)) {
            if (key in merged) {
                merged[key] = mergeWithDefaults(sparseRecord[key], merged[key]);
            } else {
                merged[key] = sparseRecord[key];
            }
        }
        return merged as T;
    }

    return sparse as T;
};

const deepClone = <T>(obj: T): T => {
    if (typeof window !== 'undefined' && typeof window.structuredClone === 'function') {
        return window.structuredClone(obj);
    }
    return JSON.parse(JSON.stringify(obj)) as T;
};
