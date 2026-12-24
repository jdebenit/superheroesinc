import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import type { StoredCharacter, CharacterViewerProps, ViewerTab, ViewerToast } from './types';
import { adaptWebCharacter, validateAndSanitizeCharacter } from '../../utils/characterAdapter';
import { useJsonExport } from '../../hooks/useJsonExport';
import { initialCharacterState } from '../../data/wizardConfig';
import { mergeWithDefaults } from '../../utils/dataCleaner';
import { getCharacterDisplayName } from '../../utils/characterDisplay';
import { normalizeSearchText } from '../shared/CatalogControls';
import { ViewerSidebar } from './sections/ViewerSidebar';
import { ViewerContent } from './sections/ViewerContent';
import Logger from '../../utils/Logger';
import './CharacterViewer.css';

const STORAGE_KEY = 'shi_viewer_characters';

export function extractPrimaryOrigin(data: Record<string, any> | undefined): string {
    const firstItem = data?.origin?.items?.[0];
    if (!firstItem || typeof firstItem !== 'object') return 'Sin origen';
    const key = Object.keys(firstItem)[0];
    return key || 'Sin origen';
}

export default function CharacterViewer({ webCharacters = [] }: CharacterViewerProps) {
    const [localCharacters, setLocalCharacters] = useState<StoredCharacter[]>([]);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<ViewerTab>('web');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedOrigin, setSelectedOrigin] = useState('Todos');
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [toast, setToast] = useState<ViewerToast | null>(null);
    const [isMobileListOpen, setIsMobileListOpen] = useState(false);
    const [hasLoadedStorage, setHasLoadedStorage] = useState(false);

    const fileInputRef = useRef<HTMLInputElement>(null);
    const toastTimerRef = useRef<number | null>(null);

    const showToast = useCallback((message: string, type: ViewerToast['type'] = 'info') => {
        setToast({ message, type });
        if (toastTimerRef.current) {
            window.clearTimeout(toastTimerRef.current);
        }
        toastTimerRef.current = window.setTimeout(() => {
            setToast(null);
        }, 3200);
    }, []);

    useEffect(() => {
        return () => {
            if (toastTimerRef.current) {
                window.clearTimeout(toastTimerRef.current);
            }
        };
    }, []);

    // Normalize and sort web characters alphabetically by Display Name
    const sortedWebChars = useMemo(() => {
        return webCharacters
            .map((char) => ({
                ...char,
                source: 'web' as const,
                data: adaptWebCharacter(char.data),
            }))
            .sort((a, b) =>
                getCharacterDisplayName(a.data).localeCompare(getCharacterDisplayName(b.data), 'es')
            );
    }, [webCharacters]);

    // Load from localStorage & optional ?char= query param on mount
    useEffect(() => {
        let migrated: StoredCharacter[] = [];
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed)) {
                    migrated = parsed
                        .filter((c: unknown): c is StoredCharacter =>
                            Boolean(c && typeof c === 'object' && 'data' in c)
                        )
                        .map((c) => ({ ...c, source: 'local' as const }));
                    setLocalCharacters(migrated);
                }
            }
        } catch (e) {
            Logger.error('Error loading characters from localStorage:', e);
        }

        // Check ?char= query parameter for direct linking
        let requestedCharId: string | null = null;
        if (typeof window !== 'undefined') {
            const params = new URLSearchParams(window.location.search);
            requestedCharId = params.get('char');
        }

        if (requestedCharId) {
            const matchWeb = sortedWebChars.find(
                (c) => c.id === requestedCharId || c.id === `web_${requestedCharId}`
            );
            const matchLocal = migrated.find((c) => c.id === requestedCharId);
            if (matchWeb) {
                setActiveTab('web');
                setSelectedId(matchWeb.id);
                setHasLoadedStorage(true);
                return;
            }
            if (matchLocal) {
                setActiveTab('local');
                setSelectedId(matchLocal.id);
                setHasLoadedStorage(true);
                return;
            }
        }

        if (migrated.length > 0) {
            setActiveTab('local');
            setSelectedId(migrated[0].id);
        } else if (sortedWebChars.length > 0) {
            setActiveTab('web');
            setSelectedId(sortedWebChars[0].id);
        }

        setHasLoadedStorage(true);
    }, [sortedWebChars]);

    // Persist localCharacters whenever they change after initial load
    useEffect(() => {
        if (!hasLoadedStorage) return;
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(localCharacters));
        } catch (e) {
            Logger.error('Error saving characters to localStorage:', e);
        }
    }, [localCharacters, hasLoadedStorage]);

    // Reset origin filter when switching tabs if current origin doesn't exist in new tab
    const activeList = activeTab === 'local' ? localCharacters : sortedWebChars;

    const availableOrigins = useMemo(() => {
        const set = new Set<string>();
        activeList.forEach((char) => set.add(extractPrimaryOrigin(char.data)));
        return ['Todos', ...Array.from(set).sort((a, b) => a.localeCompare(b, 'es'))];
    }, [activeList]);

    useEffect(() => {
        if (!availableOrigins.includes(selectedOrigin)) {
            setSelectedOrigin('Todos');
        }
    }, [availableOrigins, selectedOrigin]);

    const filteredActiveList = useMemo(() => {
        const query = normalizeSearchText(searchTerm.trim());
        return activeList.filter((char) => {
            const origin = extractPrimaryOrigin(char.data);
            const matchesOrigin = selectedOrigin === 'Todos' || origin === selectedOrigin;
            if (!matchesOrigin) return false;
            if (!query) return true;

            const alias = normalizeSearchText(char.data?.alias || '');
            const name = normalizeSearchText(char.data?.name || '');
            const originNorm = normalizeSearchText(origin);
            return alias.includes(query) || name.includes(query) || originNorm.includes(query);
        });
    }, [activeList, searchTerm, selectedOrigin]);

    const processFiles = useCallback(
        async (files: FileList | File[]) => {
            const fileArray = Array.from(files).filter((f) =>
                f.name.toLowerCase().endsWith('.json') || f.type === 'application/json'
            );

            if (fileArray.length === 0) {
                const msg = 'Selecciona al menos un archivo en formato .json.';
                setError(msg);
                showToast(msg, 'error');
                return;
            }

            const imported: StoredCharacter[] = [];
            const errors: string[] = [];

            for (const file of fileArray) {
                try {
                    const text = await file.text();
                    let parsed: unknown;
                    try {
                        parsed = JSON.parse(text);
                    } catch {
                        throw new Error(`"${file.name}" no es un JSON válido.`);
                    }

                    const validation = validateAndSanitizeCharacter(parsed, file.name);
                    if (!validation.isValid || !validation.character) {
                        throw new Error(
                            validation.errors[0] || `"${file.name}" no contiene un personaje válido.`
                        );
                    }

                    const fullData = mergeWithDefaults(validation.character, initialCharacterState);
                    imported.push({
                        id:
                            'local_' +
                            Date.now().toString() +
                            '_' +
                            Math.random().toString(36).slice(2, 9),
                        data: fullData,
                        addedAt: Date.now(),
                        source: 'local',
                    });
                } catch (err: unknown) {
                    const msg = err instanceof Error ? err.message : String(err);
                    Logger.error('Error al importar archivo JSON:', err);
                    errors.push(msg);
                }
            }

            if (imported.length > 0) {
                setLocalCharacters((prev) => [...imported, ...prev]);
                setActiveTab('local');
                setSelectedId(imported[0].id);
                setSearchTerm('');
                setSelectedOrigin('Todos');
                setIsMobileListOpen(false);
                setError(errors.length > 0 ? errors[0] : null);
                showToast(
                    imported.length === 1
                        ? `Ficha "${getCharacterDisplayName(imported[0].data)}" importada`
                        : `${imported.length} fichas importadas correctamente`,
                    'success'
                );
            } else if (errors.length > 0) {
                setError(errors[0]);
                showToast(errors[0], 'error');
            }
        },
        [showToast]
    );

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files.length > 0) {
            await processFiles(event.target.files);
        }
        if (event.target) {
            event.target.value = '';
        }
    };

    const handleDelete = useCallback(
        (id: string, e: React.MouseEvent) => {
            e.stopPropagation();
            e.preventDefault();

            if (deletingId !== id) {
                setDeletingId(id);
                window.setTimeout(() => {
                    setDeletingId((curr) => (curr === id ? null : curr));
                }, 3000);
                return;
            }

            setLocalCharacters((prev) => {
                const next = prev.filter((c) => c.id !== id);
                if (selectedId === id) {
                    setSelectedId(next[0]?.id ?? sortedWebChars[0]?.id ?? null);
                    if (next.length === 0 && sortedWebChars.length > 0) {
                        setActiveTab('web');
                    }
                }
                return next;
            });
            setDeletingId(null);
            showToast('Ficha eliminada de Mis Fichas', 'info');
        },
        [deletingId, selectedId, sortedWebChars, showToast]
    );

    const allCharacters = useMemo(
        () => [...localCharacters, ...sortedWebChars],
        [localCharacters, sortedWebChars]
    );
    const selectedCharacter = useMemo(
        () => allCharacters.find((c) => c.id === selectedId),
        [allCharacters, selectedId]
    );

    const handleSelectCharacter = useCallback((id: string) => {
        setSelectedId(id);
        setIsMobileListOpen(false);
    }, []);

    const handleEditInWizard = useCallback(() => {
        if (!selectedCharacter) return;
        try {
            const adapted = adaptWebCharacter(selectedCharacter.data);
            localStorage.setItem('characterWizardState', JSON.stringify(adapted));
            window.location.href = '/recursos/wizard-fullscreen/';
        } catch (err) {
            Logger.error('Error sending character to wizard:', err);
            showToast('Error al abrir el personaje en el Generador', 'error');
        }
    }, [selectedCharacter, showToast]);

    const handleCloneToLocal = useCallback(() => {
        if (!selectedCharacter) return;
        try {
            const adapted = adaptWebCharacter(selectedCharacter.data);
            const fullData = mergeWithDefaults(adapted, initialCharacterState);
            const cloned: StoredCharacter = {
                id: 'local_' + Date.now().toString() + '_' + Math.random().toString(36).slice(2, 9),
                data: fullData,
                addedAt: Date.now(),
                source: 'local',
            };
            setLocalCharacters((prev) => [cloned, ...prev]);
            setActiveTab('local');
            setSelectedId(cloned.id);
            showToast(
                `Copia de "${getCharacterDisplayName(cloned.data)}" guardada en Mis Fichas`,
                'success'
            );
        } catch (err) {
            Logger.error('Error cloning character:', err);
            showToast('No se pudo duplicar la ficha', 'error');
        }
    }, [selectedCharacter, showToast]);

    const handleCopyLink = useCallback(async () => {
        if (!selectedCharacter || selectedCharacter.source !== 'web') return;
        const cleanSlug = selectedCharacter.id.replace(/^web_/, '');
        const url = `${window.location.origin}/recursos/visor-fichas/?char=${encodeURIComponent(cleanSlug)}`;
        try {
            await navigator.clipboard.writeText(url);
            showToast('Enlace directo a la ficha copiado', 'success');
        } catch {
            showToast('No se pudo copiar el enlace al portapapeles', 'error');
        }
    }, [selectedCharacter, showToast]);

    const adaptedForExport = useMemo(
        () => (selectedCharacter ? adaptWebCharacter(selectedCharacter.data) : null),
        [selectedCharacter]
    );
    const { downloadJson } = useJsonExport(adaptedForExport ?? {}, showToast);

    const activeName = selectedCharacter
        ? getCharacterDisplayName(selectedCharacter.data)
        : 'Seleccionar ficha';

    return (
        <div className="viewer-shell">
            {toast && (
                <div className={`viewer-toast is-${toast.type}`} role="status" aria-live="polite">
                    <span>{toast.message}</span>
                    <button
                        type="button"
                        className="viewer-toast-close"
                        onClick={() => setToast(null)}
                        aria-label="Cerrar aviso"
                    >
                        ×
                    </button>
                </div>
            )}

            {/* Selector móvil colapsable */}
            <div className="viewer-mobile-bar">
                <button
                    type="button"
                    className="viewer-mobile-toggle"
                    onClick={() => setIsMobileListOpen((prev) => !prev)}
                    aria-expanded={isMobileListOpen}
                >
                    <span>
                        📂 <strong>{activeName}</strong>
                    </span>
                    <span className="viewer-mobile-toggle-hint">
                        {isMobileListOpen ? 'Ocultar índice ▲' : 'Cambiar ficha ▼'}
                    </span>
                </button>
            </div>

            <div className="viewer-layout">
                <div className={`viewer-sidebar-col ${isMobileListOpen ? 'is-open' : ''}`}>
                    <ViewerSidebar
                        activeTab={activeTab}
                        localCount={localCharacters.length}
                        webCount={sortedWebChars.length}
                        characters={filteredActiveList}
                        totalInTab={activeList.length}
                        selectedId={selectedId}
                        deletingId={deletingId}
                        searchTerm={searchTerm}
                        selectedOrigin={selectedOrigin}
                        availableOrigins={availableOrigins}
                        error={error}
                        fileInputRef={fileInputRef}
                        onTabChange={setActiveTab}
                        onSearchChange={setSearchTerm}
                        onOriginChange={setSelectedOrigin}
                        onSelect={handleSelectCharacter}
                        onDelete={handleDelete}
                        onFileChange={handleFileChange}
                        onDropFiles={processFiles}
                        onTriggerUpload={() => fileInputRef.current?.click()}
                    />
                </div>

                <ViewerContent
                    selectedCharacter={selectedCharacter}
                    onEditInWizard={handleEditInWizard}
                    onDownloadJson={downloadJson}
                    onCloneToLocal={handleCloneToLocal}
                    onCopyLink={handleCopyLink}
                    onShowToast={showToast}
                />
            </div>
        </div>
    );
}
