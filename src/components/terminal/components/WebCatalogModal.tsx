import { useEffect, useMemo, useState } from 'react';
import { type TmtCharacterEntry, type TmtGroup } from '../hooks/tmtTypes';
import {
    type WebCatalogCategory,
    type WebCatalogEntry,
    fetchWebCatalog,
    filterWebCatalog,
    countCatalogEntryInSession,
    buildCopyCharacterData,
} from '../utils/webCatalog';
import Modal from './Modal';
import TerminalAvatar from './TerminalAvatar';
import './WebCatalogModal.css';

interface WebCatalogModalProps {
    isOpen: boolean;
    initialRole: 'pj' | 'pnj';
    groups: TmtGroup[];
    defaultGroupId?: string;
    sessionCharacters: TmtCharacterEntry[];
    onClose: () => void;
    onImportCharacter: (data: Record<string, any>, role: 'pj' | 'pnj', groupIds?: string[]) => void;
}

const CATEGORY_LABELS: Record<WebCatalogCategory, string> = {
    personaje: 'Personaje',
    generico: 'Genérico',
    criatura: 'Criatura',
};

export default function WebCatalogModal({
    isOpen,
    initialRole,
    groups,
    defaultGroupId = '',
    sessionCharacters,
    onClose,
    onImportCharacter,
}: WebCatalogModalProps) {
    const [catalog, setCatalog] = useState<WebCatalogEntry[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState<'all' | WebCatalogCategory>('all');
    const [targetRole, setTargetRole] = useState<'pj' | 'pnj'>(initialRole);
    const [targetGroupId, setTargetGroupId] = useState<string>(defaultGroupId);

    useEffect(() => {
        if (isOpen) {
            setTargetRole(initialRole);
            setTargetGroupId(defaultGroupId);
        }
    }, [isOpen, initialRole, defaultGroupId]);

    const loadCatalog = () => {
        setLoading(true);
        setError(null);
        fetchWebCatalog()
            .then((data) => {
                setCatalog(data);
            })
            .catch((err) => {
                setError(err instanceof Error ? err.message : 'No se pudo cargar el catálogo');
            })
            .finally(() => {
                setLoading(false);
            });
    };

    useEffect(() => {
        if (isOpen && catalog.length === 0 && !loading) {
            loadCatalog();
        }
    }, [isOpen]);

    const counts = useMemo(() => {
        const res = { all: catalog.length, personaje: 0, generico: 0, criatura: 0 };
        catalog.forEach((entry) => {
            res[entry.category] += 1;
        });
        return res;
    }, [catalog]);

    const filtered = useMemo(
        () => filterWebCatalog(catalog, query, category),
        [catalog, query, category]
    );

    const handleAddPrimary = (entry: WebCatalogEntry) => {
        const cloned = JSON.parse(JSON.stringify(entry.characterData));
        onImportCharacter(cloned, targetRole, targetGroupId ? [targetGroupId] : undefined);
    };

    const handleAddCopy = (entry: WebCatalogEntry) => {
        const copyData = buildCopyCharacterData(entry, sessionCharacters, targetRole);
        onImportCharacter(copyData, targetRole, targetGroupId ? [targetGroupId] : undefined);
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="🌐 Importar desde la Web"
            className="tmt-web-catalog-modal"
            contentStyle={{ maxWidth: '860px', width: '95%' }}
        >
            <div className="tmt-catalog-container">
                <div className="tmt-catalog-toolbar">
                    <input
                        type="search"
                        className="tmt-catalog-search"
                        placeholder="Buscar por nombre, alias, etiqueta, grupo o fuente..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        autoFocus
                    />

                    <div className="tmt-catalog-role-switch" role="group" aria-label="Rol de importación">
                        <button
                            type="button"
                            className={`tmt-catalog-role-btn${targetRole === 'pj' ? ' active pj' : ''}`}
                            onClick={() => setTargetRole('pj')}
                        >
                            🧑‍🦸 Como PJ
                        </button>
                        <button
                            type="button"
                            className={`tmt-catalog-role-btn${targetRole === 'pnj' ? ' active pnj' : ''}`}
                            onClick={() => setTargetRole('pnj')}
                        >
                            👾 Como PNJ
                        </button>
                    </div>

                    {groups.length > 0 && (
                        <select
                            className="tmt-catalog-group-select"
                            aria-label="Asignar grupo al importar"
                            title="Asignar automáticamente a este grupo al importar"
                            value={targetGroupId}
                            onChange={(e) => setTargetGroupId(e.target.value)}
                        >
                            <option value="">🏷️ Sin grupo</option>
                            {groups.map((g) => (
                                <option key={g.id} value={g.id}>
                                    🏷️ {g.name}
                                </option>
                            ))}
                        </select>
                    )}
                </div>

                <div className="tmt-catalog-tabs">
                    <button
                        type="button"
                        className={`tmt-catalog-tab${category === 'all' ? ' active' : ''}`}
                        onClick={() => setCategory('all')}
                    >
                        Todos ({counts.all})
                    </button>
                    <button
                        type="button"
                        className={`tmt-catalog-tab${category === 'personaje' ? ' active' : ''}`}
                        onClick={() => setCategory('personaje')}
                    >
                        🦸 Personajes ({counts.personaje})
                    </button>
                    <button
                        type="button"
                        className={`tmt-catalog-tab${category === 'generico' ? ' active' : ''}`}
                        onClick={() => setCategory('generico')}
                    >
                        👤 Genéricos ({counts.generico})
                    </button>
                    <button
                        type="button"
                        className={`tmt-catalog-tab${category === 'criatura' ? ' active' : ''}`}
                        onClick={() => setCategory('criatura')}
                    >
                        🐉 Criaturas ({counts.criatura})
                    </button>
                </div>

                {loading && (
                    <div className="tmt-catalog-state">
                        Cargando catálogo de personajes y criaturas...
                    </div>
                )}

                {error && !loading && (
                    <div className="tmt-catalog-state error">
                        <p>⚠️ {error}</p>
                        <button type="button" className="tmt-add-btn" onClick={loadCatalog}>
                            Reintentar
                        </button>
                    </div>
                )}

                {!loading && !error && (
                    <div className="tmt-catalog-list">
                        {filtered.length === 0 ? (
                            <div className="tmt-catalog-state">
                                No se encontraron resultados para "{query}".
                            </div>
                        ) : (
                            filtered.map((entry) => {
                                const displayName = entry.alias || entry.name;
                                const subParts: string[] = [];
                                if (entry.alias && entry.name && entry.alias !== entry.name) {
                                    subParts.push(entry.name);
                                }
                                if (entry.level !== undefined && entry.level !== null && entry.level !== '') {
                                    subParts.push(`Nv. ${entry.level}`);
                                }
                                const inSessionCount = countCatalogEntryInSession(entry, sessionCharacters, targetRole);

                                return (
                                    <div key={entry.id} className="tmt-catalog-item">
                                        <TerminalAvatar
                                            icon={entry.image}
                                            name={displayName}
                                            className={`tmt-entity-avatar${targetRole === 'pnj' ? ' npc' : ''}`}
                                        />
                                        <div className="tmt-catalog-item-info">
                                            <div className="tmt-catalog-item-head">
                                                <span className="tmt-catalog-item-name">{displayName}</span>
                                                <span className={`tmt-catalog-badge ${entry.category}`}>
                                                    {CATEGORY_LABELS[entry.category]}
                                                </span>
                                                {subParts.length > 0 && (
                                                    <span className="tmt-catalog-item-meta">
                                                        {subParts.join(' · ')}
                                                    </span>
                                                )}
                                            </div>
                                            {entry.description && (
                                                <p className="tmt-catalog-item-desc">{entry.description}</p>
                                            )}
                                        </div>
                                        <div className="tmt-catalog-item-actions">
                                            {inSessionCount > 0 ? (
                                                <>
                                                    <span className="tmt-catalog-added-badge">
                                                        ✓ {inSessionCount > 1 ? `x${inSessionCount}` : 'Añadido'}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        className="tmt-catalog-copy-btn"
                                                        title={`Añadir copia numerada como ${targetRole.toUpperCase()}`}
                                                        onClick={() => handleAddCopy(entry)}
                                                    >
                                                        + Copia
                                                    </button>
                                                </>
                                            ) : (
                                                <button
                                                    type="button"
                                                    className={`tmt-add-btn tmt-catalog-import-btn${targetRole === 'pnj' ? ' tmt-add-btn--npc' : ''}`}
                                                    onClick={() => handleAddPrimary(entry)}
                                                >
                                                    + Añadir
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                )}
            </div>
        </Modal>
    );
}
