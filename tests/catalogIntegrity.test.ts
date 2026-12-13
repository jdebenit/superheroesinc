import { describe, it, expect } from 'vitest';
import { POWERS } from '../src/data/powers';
import { POWERS_DETAILS } from '../src/data/powers/index';
import { SPELLS, BOOK_URLS } from '../src/data/spells';
import { SPELLS_DETAILS } from '../src/data/spells/index';
import { TECH_MODULES } from '../src/data/techModules';

describe('Integridad de Catálogos (Poderes, Hechizos y Módulos Tecnológicos)', () => {
    it('BOOK_URLS contiene URLs válidas de Suseya Ediciones', () => {
        const entries = Object.entries(BOOK_URLS);
        expect(entries.length).toBeGreaterThanOrEqual(2);
        for (const [book, url] of entries) {
            expect(book.trim().length).toBeGreaterThan(0);
            expect(url).toMatch(/^https:\/\//);
        }
    });

    describe('Catálogo de Poderes (POWERS y POWERS_DETAILS)', () => {
        it('todos los poderes tienen id único, libro válido y página positiva', () => {
            const ids = new Set<string>();
            for (const power of POWERS) {
                expect(power.id.trim().length).toBeGreaterThan(0);
                expect(power.name.trim().length).toBeGreaterThan(0);
                expect(ids.has(power.id), `ID duplicado en POWERS: ${power.id}`).toBe(false);
                ids.add(power.id);

                expect(power.book, `Poder sin libro: ${power.id}`).toBeDefined();
                expect(BOOK_URLS[power.book!], `Libro sin URL en BOOK_URLS: ${power.book}`).toBeDefined();
                expect(power.page, `Poder sin página: ${power.id}`).toBeGreaterThan(0);
                expect(Number.isInteger(power.page)).toBe(true);
            }
        });

        it('todas las claves de POWERS_DETAILS existen en POWERS y tienen descripción', () => {
            const validIds = new Set(POWERS.map((p) => p.id));
            const detailKeys = Object.keys(POWERS_DETAILS);
            expect(detailKeys.length).toBeGreaterThan(0);

            for (const key of detailKeys) {
                expect(validIds.has(key), `Detalle huérfano en POWERS_DETAILS: ${key}`).toBe(true);
                const detail = POWERS_DETAILS[key];
                expect(detail.description.trim().length).toBeGreaterThan(0);
            }
        });

        it('Emisión de energía mantiene la errata corregida de la FAQ en rango Bajo (25 + 1d100)', () => {
            const emision = POWERS_DETAILS['emision_de_energia'];
            expect(emision).toBeDefined();
            const bajo = emision.ranks?.find((r) => r.level === 'Bajo');
            expect(bajo).toBeDefined();
            expect(bajo!.text).toContain('25 + 1d100');
        });
    });

    describe('Catálogo de Hechizos (SPELLS y SPELLS_DETAILS)', () => {
        it('todos los hechizos tienen id único, libro válido y página positiva', () => {
            const ids = new Set<string>();
            for (const spell of SPELLS) {
                expect(spell.id.trim().length).toBeGreaterThan(0);
                expect(spell.name.trim().length).toBeGreaterThan(0);
                expect(ids.has(spell.id), `ID duplicado en SPELLS: ${spell.id}`).toBe(false);
                ids.add(spell.id);

                expect(spell.book, `Hechizo sin libro: ${spell.id}`).toBeDefined();
                expect(BOOK_URLS[spell.book!], `Libro sin URL en BOOK_URLS: ${spell.book}`).toBeDefined();
                expect(spell.page, `Hechizo sin página: ${spell.id}`).toBeGreaterThan(0);
                expect(Number.isInteger(spell.page)).toBe(true);
            }
        });

        it('todas las claves de SPELLS_DETAILS existen en SPELLS con descripción y rangos', () => {
            const validIds = new Set(SPELLS.map((s) => s.id));
            const detailKeys = Object.keys(SPELLS_DETAILS);
            expect(detailKeys.length).toBeGreaterThan(0);

            for (const key of detailKeys) {
                expect(validIds.has(key), `Detalle huérfano en SPELLS_DETAILS: ${key}`).toBe(true);
                const detail = SPELLS_DETAILS[key];
                expect(detail.description.trim().length).toBeGreaterThan(0);
                expect(Array.isArray(detail.ranks) && detail.ranks.length > 0).toBe(true);
            }
        });
    });

    describe('Catálogo de Módulos Tecnológicos (TECH_MODULES)', () => {
        it('todos los módulos tienen id único, descripción, libro válido y página positiva', () => {
            const ids = new Set<string>();
            for (const mod of TECH_MODULES) {
                expect(mod.id.trim().length).toBeGreaterThan(0);
                expect(mod.name.trim().length).toBeGreaterThan(0);
                expect(ids.has(mod.id), `ID duplicado en TECH_MODULES: ${mod.id}`).toBe(false);
                ids.add(mod.id);

                expect(mod.description.trim().length).toBeGreaterThan(0);
                expect(mod.book, `Módulo sin libro: ${mod.id}`).toBeDefined();
                expect(BOOK_URLS[mod.book!], `Libro sin URL en BOOK_URLS: ${mod.book}`).toBeDefined();
                expect(mod.page, `Módulo sin página: ${mod.id}`).toBeGreaterThan(0);
                expect(Number.isInteger(mod.page)).toBe(true);
            }
        });
    });
});
