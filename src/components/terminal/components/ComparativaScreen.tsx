import { useState, useMemo } from 'react';
import { type TmtCharacterEntry, type TmtGroup } from '../hooks/useTmtStore';
import { charName, getStatValue } from '../utils/tmtUtils';
import { useCharacterSheetData } from '../../character/hooks/useCharacterSheetData';
import GroupFilterBar from './GroupFilterBar';
import TerminalAvatar from './TerminalAvatar';
import './ComparativaScreen.css';

interface ComparativaScreenProps {
    characters: TmtCharacterEntry[];
    groups: TmtGroup[];
}

type Section = 'attributes' | 'skills' | 'powers' | 'spells' | 'tech' | 'combat' | 'other';

export default function ComparativaScreen({ characters, groups }: ComparativaScreenProps) {
    const [selectedRole, setSelectedRole] = useState<'all' | 'pj' | 'pnj'>('all');
    const [selectedGroupIds, setSelectedGroupIds] = useState<string[]>([]);
    const [visibleSections, setVisibleSections] = useState<Section[]>(['attributes', 'combat', 'other', 'skills', 'powers', 'spells', 'tech']);

    // Filters
    const filteredCharacters = useMemo(() => {
        return characters.filter(c => {
            const roleMatch = selectedRole === 'all' || c.role === selectedRole;
            const groupMatch = selectedGroupIds.length === 0 || selectedGroupIds.some(id => c.groupIds.includes(id));
            return roleMatch && groupMatch;
        });
    }, [characters, selectedRole, selectedGroupIds]);

    // Centralized projection via CharacterSheet engine (includes modPerLevel, overrides, normalized techModules, spells, powers)
    const sheetDataById = useMemo(() => {
        const map = new Map<string, ReturnType<typeof useCharacterSheetData>>();
        characters.forEach(c => {
            map.set(c.id, useCharacterSheetData(c.characterData));
        });
        return map;
    }, [characters]);

    // Data Extraction
    const allAttributes = useMemo(() => {
        const attrs = new Set<string>();
        characters.forEach(c => {
            const values = sheetDataById.get(c.id)?.activeCharacter?.attributes?.values || {};
            Object.keys(values).forEach(k => attrs.add(k));
        });
        return Array.from(attrs).sort();
    }, [characters, sheetDataById]);

    const allSkills = useMemo(() => {
        const skills = new Set<string>();
        characters.forEach(c => {
            const sd = sheetDataById.get(c.id);
            (sd?.generalSkillItems || []).forEach((s: any) => s?.name && skills.add(s.name));
            (sd?.specialSkillItems || []).forEach((s: any) => s?.name && skills.add(s.name));
        });
        return Array.from(skills).sort();
    }, [characters, sheetDataById]);

    const allPowers = useMemo(() => {
        const powers = new Set<string>();
        characters.forEach(c => {
            (sheetDataById.get(c.id)?.powersData || []).forEach(p => {
                if (p.name) powers.add(p.name);
            });
        });
        return Array.from(powers).sort();
    }, [characters, sheetDataById]);

    const allSpells = useMemo(() => {
        const spells = new Set<string>();
        characters.forEach(c => {
            (sheetDataById.get(c.id)?.spellsData || []).forEach(s => {
                if (s.name) spells.add(s.name);
            });
        });
        return Array.from(spells).sort();
    }, [characters, sheetDataById]);

    const allTechModules = useMemo(() => {
        const modules = new Set<string>();
        characters.forEach(c => {
            (sheetDataById.get(c.id)?.techData || []).forEach(m => {
                if (m.name) modules.add(m.name);
            });
        });
        return Array.from(modules).sort();
    }, [characters, sheetDataById]);

    const allCombatStats = useMemo(() => {
        const stats = new Set<string>();
        characters.forEach(c => {
            (sheetDataById.get(c.id)?.combatStats || []).forEach(s => {
                if (s.label) stats.add(s.label);
            });
        });
        return Array.from(stats).sort();
    }, [characters, sheetDataById]);

    const allOtherStats = useMemo(() => {
        const stats = new Set<string>();
        characters.forEach(c => {
            (sheetDataById.get(c.id)?.otherStats || []).forEach(s => {
                if (s.label) stats.add(s.label);
            });
        });
        return Array.from(stats).sort();
    }, [characters, sheetDataById]);

    const toggleGroup = (id: string) => {
        setSelectedGroupIds(curr =>
            curr.includes(id) ? curr.filter(i => i !== id) : [...curr, id]
        );
    };

    const toggleSection = (section: Section) => {
        setVisibleSections(curr =>
            curr.includes(section) ? curr.filter(s => s !== section) : [...curr, section]
        );
    };

    return (
        <div className="tmt-screen comparativa-screen">
            <div className="tmt-screen-banner">
                <span className="tmt-screen-banner-icon">📊</span>
                <div className="tmt-screen-banner-text">
                    <h2>Comparativa de Personajes</h2>
                    <p>Comparando <strong>{filteredCharacters.length}</strong> personajes</p>
                </div>
            </div>

            <GroupFilterBar
                groups={groups}
                selectedGroupIds={selectedGroupIds}
                onToggleGroup={toggleGroup}
                onClearFilters={() => setSelectedGroupIds([])}
            />

            <div className="comparativa-controls">
                <div className="comparativa-filters-row">
                    <div className="filter-group">
                        <label>ROL:</label>
                        <select value={selectedRole} onChange={(e) => setSelectedRole(e.target.value as 'all' | 'pj' | 'pnj')}>
                            <option value="all">Todos los Roles</option>
                            <option value="pj">PJs (Protagonistas)</option>
                            <option value="pnj">PNJs (Antagonistas/Secundarios)</option>
                        </select>
                    </div>
                </div>

                <div className="section-toggles">
                    <label>VER SECCIONES:</label>
                    <button className={visibleSections.includes('attributes') ? 'active' : ''} onClick={() => toggleSection('attributes')}>Características</button>
                    <button className={visibleSections.includes('combat') ? 'active' : ''} onClick={() => toggleSection('combat')}>Combate</button>
                    <button className={visibleSections.includes('other') ? 'active' : ''} onClick={() => toggleSection('other')}>Otros</button>
                    <button className={visibleSections.includes('skills') ? 'active' : ''} onClick={() => toggleSection('skills')}>Habilidades</button>
                    <button className={visibleSections.includes('powers') ? 'active' : ''} onClick={() => toggleSection('powers')}>Poderes</button>
                    {allSpells.length > 0 && (
                        <button className={visibleSections.includes('spells') ? 'active' : ''} onClick={() => toggleSection('spells')}>Hechizos</button>
                    )}
                    {allTechModules.length > 0 && (
                        <button className={visibleSections.includes('tech') ? 'active' : ''} onClick={() => toggleSection('tech')}>Módulos</button>
                    )}
                </div>
            </div>

            <div className="comparativa-table-container">
                <table className="comparativa-table">
                    <thead>
                        <tr>
                            <th className="sticky-col">Personaje</th>
                            {visibleSections.includes('attributes') && allAttributes.map(a => <th key={a} className="attr-header">{a.slice(0, 3).toUpperCase()}</th>)}
                            {visibleSections.includes('combat') && allCombatStats.map(s => <th key={s} className="combat-header">{s}</th>)}
                            {visibleSections.includes('other') && allOtherStats.map(s => <th key={s} className="other-header">{s}</th>)}
                            {visibleSections.includes('skills') && allSkills.map(s => <th key={s} className="skill-header">{s}</th>)}
                            {visibleSections.includes('powers') && allPowers.map(p => <th key={p} className="power-header">{p}</th>)}
                            {visibleSections.includes('spells') && allSpells.map(sp => <th key={sp} className="spell-header">{sp}</th>)}
                            {visibleSections.includes('tech') && allTechModules.map(tm => <th key={tm} className="tech-header">{tm}</th>)}
                        </tr>
                    </thead>
                    <tbody>
                        {filteredCharacters.map(c => {
                            const sd = sheetDataById.get(c.id);
                            const data = sd?.activeCharacter || c.characterData;
                            const charAttrs = data?.attributes?.values || {};
                            const charSkills = [...(sd?.generalSkillItems || []), ...(sd?.specialSkillItems || [])];
                            const charPowers = sd?.powersData || [];
                            const charSpells = sd?.spellsData || [];
                            const charTech = sd?.techData || [];
                            const charCombat = sd?.combatStats || [];
                            const charOther = sd?.otherStats || [];
                            const displayName = charName(c);

                            return (
                                <tr key={c.id}>
                                    <td className="sticky-col char-name-cell">
                                        <div className="char-name-wrapper">
                                            <span className={`role-indicator ${c.role}`}>{c.role === 'pj' ? 'P' : 'N'}</span>
                                            <TerminalAvatar
                                                icon={data?.icon}
                                                name={displayName}
                                                className="char-avatar-mini"
                                            />
                                            <span className="char-name-text">{displayName}</span>
                                        </div>
                                    </td>
                                    {visibleSections.includes('attributes') && allAttributes.map(a => (
                                        <td key={a} className="value-cell attr-cell">{charAttrs[a] || '-'}</td>
                                    ))}
                                    {visibleSections.includes('combat') && allCombatStats.map(s => (
                                        <td key={s} className="value-cell combat-cell">{getStatValue(charCombat, s)}</td>
                                    ))}
                                    {visibleSections.includes('other') && allOtherStats.map(s => (
                                        <td key={s} className="value-cell other-cell">{getStatValue(charOther, s)}</td>
                                    ))}
                                    {visibleSections.includes('skills') && allSkills.map(s => {
                                        const skill = charSkills.find((sk: any) => sk.name === s);
                                        return <td key={s} className="value-cell skill-cell">{skill ? skill.value : '-'}</td>;
                                    })}
                                    {visibleSections.includes('powers') && allPowers.map(p => {
                                        const power = charPowers.find(pw => pw.name === p);
                                        return <td key={p} className="value-cell power-cell">{power ? (power.rank || power.val || '✓') : '-'}</td>;
                                    })}
                                    {visibleSections.includes('spells') && allSpells.map(sp => {
                                        const spell = charSpells.find(item => item.name === sp);
                                        return <td key={sp} className="value-cell spell-cell">{spell ? (spell.rank || '✓') : '-'}</td>;
                                    })}
                                    {visibleSections.includes('tech') && allTechModules.map(tm => {
                                        const mod = charTech.find(item => item.name === tm);
                                        return <td key={tm} className="value-cell tech-cell">{mod ? (mod.location || '✓') : '-'}</td>;
                                    })}
                                </tr>
                            );
                        })}
                        {filteredCharacters.length === 0 && (
                            <tr>
                                <td colSpan={100} className="empty-table-msg">No hay personajes que coincidan con los filtros.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
