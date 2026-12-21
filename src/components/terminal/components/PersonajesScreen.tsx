import React, { useState, useRef, useMemo } from 'react';
import { type TmtCharacterEntry, type TmtGroup } from '../hooks/useTmtStore';
import { charName, charSubtitle } from '../utils/tmtUtils';
import EntityRow from './EntityRow';
import Modal from './Modal';
import WebCatalogModal from './WebCatalogModal';
import Logger from '../../../utils/Logger';

interface PersonajesScreenProps {
    characters: TmtCharacterEntry[];
    groups: TmtGroup[];
    onAddCharacter: (data: Record<string, any>, role: 'pj' | 'pnj', groupIds?: string[]) => void;
    onRemove: (id: string) => void;
    onToggleRole: (id: string, role: 'pj' | 'pnj') => void;
    onToggleGroup: (charId: string, groupId: string) => void;
    onAddGroup: (name: string, color?: string) => void;
    onUpdateGroup: (id: string, name: string, color?: string) => void;
    onDeleteGroup: (id: string) => void;
}

const PRESET_COLORS = [
    '#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#6366f1', '#a855f7',
    '#ec4899', '#06b6d4', '#84cc16', '#f97316', '#64748b', '#1e293b',
    '#14b8a6', '#78350f', '#1e3a8a', '#701a75'
];


export default function PersonajesScreen({
    characters,
    groups,
    onAddCharacter,
    onRemove,
    onToggleRole,
    onToggleGroup,
    onAddGroup,
    onUpdateGroup,
    onDeleteGroup
}: PersonajesScreenProps) {
    const [showGroupAdmin, setShowGroupAdmin] = useState(false);
    const [webCatalogModal, setWebCatalogModal] = useState<{ isOpen: boolean; role: 'pj' | 'pnj' }>({
        isOpen: false,
        role: 'pnj'
    });
    const [searchQuery, setSearchQuery] = useState('');
    const [filterGroupId, setFilterGroupId] = useState<string>('');
    const [newGroupName, setNewGroupName] = useState('');
    const [selectedColor, setSelectedColor] = useState(PRESET_COLORS[0]);
    const [editingGroupId, setEditingGroupId] = useState<string | null>(null);
    const [editingGroupName, setEditingGroupName] = useState('');
    const [editingGroupColor, setEditingGroupColor] = useState(PRESET_COLORS[0]);
    const pjInputRef = useRef<HTMLInputElement>(null);
    const pnjInputRef = useRef<HTMLInputElement>(null);

    const normalizeText = (s: string) =>
        (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

    const filteredCharacters = useMemo(() => {
        const q = normalizeText(searchQuery);
        return characters.filter((c) => {
            if (filterGroupId && !c.groupIds.includes(filterGroupId)) {
                return false;
            }
            if (!q) return true;
            const groupNames = groups
                .filter((g) => c.groupIds.includes(g.id))
                .map((g) => g.name)
                .join(' ');
            const haystack = normalizeText(
                `${charName(c)} ${charSubtitle(c)} ${c.characterData?.name || ''} ${c.characterData?.alias || ''} ${groupNames}`
            );
            return haystack.includes(q);
        });
    }, [characters, groups, searchQuery, filterGroupId]);

    const pjs = filteredCharacters.filter((c) => c.role === 'pj');
    const pnjs = filteredCharacters.filter((c) => c.role === 'pnj');
    const totalPjs = characters.filter((c) => c.role === 'pj').length;
    const totalPnjs = characters.filter((c) => c.role === 'pnj').length;
    const hasActiveFilter = Boolean(searchQuery.trim() || filterGroupId);

    const handleImport = (e: React.ChangeEvent<HTMLInputElement>, role: 'pj' | 'pnj') => {
        const files = Array.from(e.target.files || []);
        files.forEach(file => {
            const reader = new FileReader();
            reader.onload = (ev) => {
                try {
                    const data = JSON.parse(ev.target?.result as string);
                    if (!data || typeof data !== 'object' || (!data.name && !data.alias && !data.attributes)) {
                        alert(`❌ El archivo "${file.name}" no parece una ficha de personaje válida.`);
                        return;
                    }
                    onAddCharacter(data, role, filterGroupId ? [filterGroupId] : undefined);
                } catch (err) {
                    Logger.error('Error parsing character JSON:', err);
                    alert(`❌ Error al leer el archivo JSON "${file.name}".`);
                }
            };
            reader.readAsText(file);
        });
        // Reset input so importing the same file again triggers change
        e.target.value = '';
    };

    const handleCreateGroup = () => {
        const trimmed = newGroupName.trim();
        if (!trimmed) return;
        onAddGroup(trimmed, selectedColor);
        setNewGroupName('');
    };

    const startEditingGroup = (g: TmtGroup) => {
        setEditingGroupId(g.id);
        setEditingGroupName(g.name);
        setEditingGroupColor(g.color || PRESET_COLORS[0]);
    };

    const saveEditingGroup = () => {
        if (!editingGroupId) return;
        const trimmed = editingGroupName.trim();
        if (!trimmed) return;
        onUpdateGroup(editingGroupId, trimmed, editingGroupColor);
        setEditingGroupId(null);
    };

    return (
        <div className="tmt-screen">
            <div className="tmt-screen-banner">
                <span className="tmt-screen-banner-icon">🎭</span>
                <div className="tmt-screen-banner-text">
                    <h2>Personajes y Grupos</h2>
                    <p>Organiza los PJs, PNJs y criaturas de tu sesión y agrúpalos por escena o bando.</p>
                </div>
                <div className="tmt-screen-actions">
                    <button className="tmt-add-btn" onClick={() => setShowGroupAdmin(true)}>
                        🏷️ Administrar Grupos
                    </button>
                </div>
            </div>

            {(characters.length > 0 || groups.length > 0) && (
                <div className="tmt-section tmt-personajes-filter-bar">
                    <div className="tmt-personajes-filter-row">
                        <input
                            type="search"
                            className="tmt-personajes-search"
                            placeholder="🔎 Buscar personaje, PNJ, criatura o grupo..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        {hasActiveFilter && (
                            <button
                                type="button"
                                className="tmt-header-btn"
                                onClick={() => {
                                    setSearchQuery('');
                                    setFilterGroupId('');
                                }}
                            >
                                ✕ Limpiar filtro
                            </button>
                        )}
                    </div>
                    {groups.length > 0 && (
                        <div className="tmt-group-badges">
                            {groups.map(g => {
                                const isSelected = filterGroupId === g.id;
                                return (
                                    <button
                                        key={g.id}
                                        type="button"
                                        className={`tmt-group-badge-item${isSelected ? ' is-selected-filter' : ''}`}
                                        style={{ backgroundColor: g.color || '#4b5563' }}
                                        title={isSelected ? 'Quitar filtro de este grupo' : `Filtrar por grupo "${g.name}"`}
                                        onClick={() => setFilterGroupId(isSelected ? '' : g.id)}
                                    >
                                        {isSelected ? `✓ ${g.name}` : g.name}
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>
            )}

            <div className="tmt-section">
                <div className="tmt-section-header">
                    <span className="tmt-section-title">
                        🧑‍🦸 PJs ({hasActiveFilter ? `${pjs.length}/${totalPjs}` : totalPjs})
                    </span>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <button
                            className="tmt-add-btn"
                            onClick={() => setWebCatalogModal({ isOpen: true, role: 'pj' })}
                        >
                            🌐 Desde la Web
                        </button>
                        <button className="tmt-add-btn" onClick={() => pjInputRef.current?.click()}>
                            📂 Cargar JSON
                        </button>
                    </div>
                    <input ref={pjInputRef} type="file" multiple hidden onChange={(e) => handleImport(e, 'pj')} />
                </div>
                <div className="tmt-entity-list">
                    {pjs.length === 0 ? (
                        <p className="tmt-empty-msg">
                            {hasActiveFilter
                                ? 'No hay PJs que coincidan con el filtro actual.'
                                : <>No hay PJs cargados. Usa <strong>🌐 Desde la Web</strong> o <strong>📂 Cargar JSON</strong> para añadir protagonistas.</>}
                        </p>
                    ) : (
                        pjs.map(e => <EntityRow key={e.id} entry={e} groups={groups} onRemove={onRemove} onToggleRole={onToggleRole} onToggleGroup={onToggleGroup} />)
                    )}
                </div>
            </div>

            <div className="tmt-section">
                <div className="tmt-section-header">
                    <span className="tmt-section-title">
                        👾 PNJs ({hasActiveFilter ? `${pnjs.length}/${totalPnjs}` : totalPnjs})
                    </span>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <button
                            className="tmt-add-btn tmt-add-btn--npc"
                            onClick={() => setWebCatalogModal({ isOpen: true, role: 'pnj' })}
                        >
                            🌐 Desde la Web
                        </button>
                        <button className="tmt-add-btn tmt-add-btn--npc" onClick={() => pnjInputRef.current?.click()}>
                            📂 Cargar JSON
                        </button>
                    </div>
                    <input ref={pnjInputRef} type="file" multiple hidden onChange={(e) => handleImport(e, 'pnj')} />
                </div>
                <div className="tmt-entity-list">
                    {pnjs.length === 0 ? (
                        <p className="tmt-empty-msg">
                            {hasActiveFilter
                                ? 'No hay PNJs que coincidan con el filtro actual.'
                                : <>No hay PNJs ni criaturas cargadas. Usa <strong>🌐 Desde la Web</strong> para importar enemigos, genéricos o criaturas.</>}
                        </p>
                    ) : (
                        pnjs.map(e => <EntityRow key={e.id} entry={e} groups={groups} onRemove={onRemove} onToggleRole={onToggleRole} onToggleGroup={onToggleGroup} />)
                    )}
                </div>
            </div>

            <Modal isOpen={showGroupAdmin} onClose={() => setShowGroupAdmin(false)} title="Administrar Grupos">
                <div className="tmt-group-admin">
                    <div className="tmt-add-group-form">
                        <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.85rem', fontWeight: 700, color: '#64748b' }}>NUEVO GRUPO</p>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <input
                                className="tmt-details-input"
                                placeholder="Nombre del grupo..."
                                value={newGroupName}
                                onChange={(e) => setNewGroupName(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        handleCreateGroup();
                                    }
                                }}
                                style={{ flex: 1 }}
                            />
                            <button className="tmt-add-btn" onClick={handleCreateGroup}>Añadir</button>
                        </div>
                        <div className="tmt-color-palette">
                            {PRESET_COLORS.map(c => (
                                <button 
                                    key={c} 
                                    className={`tmt-palette-btn${selectedColor === c ? ' active' : ''}`} 
                                    style={{ backgroundColor: c }} 
                                    onClick={() => setSelectedColor(c)}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="tmt-group-list">
                        <p style={{ margin: '0 0 1rem 0', fontSize: '0.85rem', fontWeight: 700, color: '#64748b' }}>GRUPOS EXISTENTES</p>
                        {groups.length === 0 && (
                            <p className="tmt-empty-msg" style={{ padding: '0.5rem 0' }}>Todavía no has creado ningún grupo.</p>
                        )}
                        {groups.map(g => {
                            const isEditing = editingGroupId === g.id;
                            if (isEditing) {
                                return (
                                    <div key={g.id} className="tmt-group-list-item tmt-group-list-item--editing">
                                        <div style={{ display: 'flex', gap: '0.5rem', width: '100%', alignItems: 'center' }}>
                                            <div className="tmt-group-color-preview" style={{ backgroundColor: editingGroupColor }} />
                                            <input
                                                className="tmt-details-input"
                                                value={editingGroupName}
                                                onChange={(e) => setEditingGroupName(e.target.value)}
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter') {
                                                        e.preventDefault();
                                                        saveEditingGroup();
                                                    }
                                                }}
                                                style={{ flex: 1, padding: '0.4rem 0.65rem' }}
                                                autoFocus
                                            />
                                            <button type="button" className="tmt-icon-btn" title="Guardar cambios" onClick={saveEditingGroup}>✓</button>
                                            <button type="button" className="tmt-icon-btn" title="Cancelar" onClick={() => setEditingGroupId(null)}>✕</button>
                                        </div>
                                        <div className="tmt-color-palette" style={{ marginTop: '0.5rem' }}>
                                            {PRESET_COLORS.map(c => (
                                                <button
                                                    key={c}
                                                    type="button"
                                                    className={`tmt-palette-btn${editingGroupColor === c ? ' active' : ''}`}
                                                    style={{ backgroundColor: c }}
                                                    onClick={() => setEditingGroupColor(c)}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                );
                            }
                            return (
                                <div key={g.id} className="tmt-group-list-item">
                                    <div className="tmt-group-color-preview" style={{ backgroundColor: g.color || '#4b5563' }} />
                                    <span className="tmt-group-name" style={{ flex: 1, fontWeight: 700 }}>{g.name}</span>
                                    <button
                                        type="button"
                                        className="tmt-icon-btn"
                                        title={`Editar grupo ${g.name}`}
                                        onClick={() => startEditingGroup(g)}
                                    >
                                        ✏️
                                    </button>
                                    <button
                                        type="button"
                                        className="tmt-icon-btn danger"
                                        title={`Eliminar grupo ${g.name}`}
                                        onClick={() => {
                                            if (window.confirm(`¿Eliminar el grupo "${g.name}"?`)) {
                                                if (filterGroupId === g.id) setFilterGroupId('');
                                                onDeleteGroup(g.id);
                                            }
                                        }}
                                    >
                                        🗑️
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </Modal>
            <WebCatalogModal
                isOpen={webCatalogModal.isOpen}
                initialRole={webCatalogModal.role}
                groups={groups}
                defaultGroupId={filterGroupId}
                sessionCharacters={characters}
                onClose={() => setWebCatalogModal(prev => ({ ...prev, isOpen: false }))}
                onImportCharacter={onAddCharacter}
            />
        </div>
    );
}
