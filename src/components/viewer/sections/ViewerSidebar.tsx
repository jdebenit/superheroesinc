import React, { useState } from 'react';
import type { StoredCharacter, ViewerTab } from '../types';
import {
    getInitials,
    getCharacterDisplayName,
    normalizeCharacterIconUrl,
} from '../../../utils/characterDisplay';
import { extractPrimaryOrigin } from '../CharacterViewer';

export interface ViewerSidebarProps {
    activeTab: ViewerTab;
    localCount: number;
    webCount: number;
    characters: StoredCharacter[];
    totalInTab: number;
    selectedId: string | null;
    deletingId: string | null;
    searchTerm: string;
    selectedOrigin: string;
    availableOrigins: string[];
    error: string | null;
    fileInputRef: React.RefObject<HTMLInputElement | null>;
    onTabChange: (tab: ViewerTab) => void;
    onSearchChange: (value: string) => void;
    onOriginChange: (origin: string) => void;
    onSelect: (id: string) => void;
    onDelete: (id: string, e: React.MouseEvent) => void;
    onFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onDropFiles: (files: FileList | File[]) => void;
    onTriggerUpload: () => void;
}

export const ViewerSidebar: React.FC<ViewerSidebarProps> = ({
    activeTab,
    localCount,
    webCount,
    characters,
    totalInTab,
    selectedId,
    deletingId,
    searchTerm,
    selectedOrigin,
    availableOrigins,
    error,
    fileInputRef,
    onTabChange,
    onSearchChange,
    onOriginChange,
    onSelect,
    onDelete,
    onFileChange,
    onDropFiles,
    onTriggerUpload,
}) => {
    const [isDragging, setIsDragging] = useState(false);

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        if (!isDragging) setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            onDropFiles(e.dataTransfer.files);
        }
    };

    return (
        <aside className="viewer-sidebar" aria-label="Índice de fichas">
            {/* Zona Drag & Drop + Subida JSON */}
            <div
                className={`upload-dropzone ${isDragging ? 'is-dragging' : ''}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={onFileChange}
                    accept=".json,application/json"
                    multiple
                    style={{ display: 'none' }}
                />
                <div className="upload-dropzone-icon" aria-hidden="true">
                    {isDragging ? '📥' : '📄'}
                </div>
                <p className="upload-dropzone-title">
                    {isDragging ? 'Suelta aquí tus archivos JSON' : 'Importar fichas JSON'}
                </p>
                <p className="upload-dropzone-hint">
                    Arrastra uno o varios archivos <code>.json</code> o selecciónalos desde tu equipo.
                </p>
                <button type="button" onClick={onTriggerUpload} className="upload-btn">
                    ➕ Subir archivo(s) JSON
                </button>
                {error && <div className="error-msg">{error}</div>}
            </div>

            {/* Panel de Archivo con Pestañas + Filtros + Lista */}
            <div className="sidebar-archive-card">
                <div className="sidebar-tabs" role="tablist" aria-label="Origen de las fichas">
                    <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === 'local'}
                        className={`sidebar-tab ${activeTab === 'local' ? 'active' : ''}`}
                        onClick={() => onTabChange('local')}
                    >
                        <span>Mis Fichas</span>
                        <span className="tab-count">{localCount}</span>
                    </button>
                    <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === 'web'}
                        className={`sidebar-tab ${activeTab === 'web' ? 'active' : ''}`}
                        onClick={() => onTabChange('web')}
                    >
                        <span>Oficiales</span>
                        <span className="tab-count">{webCount}</span>
                    </button>
                </div>

                <div className="sidebar-filters">
                    <input
                        type="search"
                        value={searchTerm}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Buscar por alias, nombre u origen..."
                        className="sidebar-search-input"
                        aria-label="Buscar ficha"
                    />
                    <div className="sidebar-filter-row">
                        <select
                            value={selectedOrigin}
                            onChange={(e) => onOriginChange(e.target.value)}
                            className="sidebar-origin-select"
                            aria-label="Filtrar por origen"
                        >
                            {availableOrigins.map((origin) => (
                                <option key={origin} value={origin}>
                                    {origin === 'Todos' ? 'Todos los orígenes' : origin}
                                </option>
                            ))}
                        </select>
                        <span className="sidebar-count-label">
                            {characters.length}/{totalInTab}
                        </span>
                    </div>
                </div>

                <div className="sidebar-list-scroll">
                    {characters.length === 0 ? (
                        <div className="empty-list-msg">
                            {totalInTab === 0 && activeTab === 'local' ? (
                                <>
                                    <p>Aún no tienes fichas guardadas en este navegador.</p>
                                    <p className="empty-list-sub">
                                        Sube un <code>.json</code> o explora las{' '}
                                        <button
                                            type="button"
                                            className="inline-link-btn"
                                            onClick={() => onTabChange('web')}
                                        >
                                            {webCount} fichas oficiales
                                        </button>
                                        .
                                    </p>
                                </>
                            ) : (
                                <p>No hay fichas que coincidan con el filtro.</p>
                            )}
                        </div>
                    ) : (
                        <ul className="char-list">
                            {characters.map((char) => {
                                const displayName = getCharacterDisplayName(char.data);
                                const iconUrl = normalizeCharacterIconUrl(char.data?.icon);
                                const origin = extractPrimaryOrigin(char.data);
                                const isLocal = char.source === 'local';

                                return (
                                    <li
                                        key={char.id}
                                        className={`list-item ${selectedId === char.id ? 'active' : ''} ${deletingId === char.id ? 'deleting' : ''}`}
                                    >
                                        <button
                                            type="button"
                                            className="list-item-clickable"
                                            onClick={() => onSelect(char.id)}
                                        >
                                            <div className={`char-avatar ${isLocal ? 'local' : 'web'}`}>
                                                {iconUrl ? (
                                                    <img src={iconUrl} alt={displayName} loading="lazy" />
                                                ) : (
                                                    getInitials(displayName)
                                                )}
                                            </div>
                                            <div className="list-item-info">
                                                <div className="char-name">
                                                    {char.data?.alias ? (
                                                        <>
                                                            <span>{char.data.alias}</span>
                                                            {char.data.name && (
                                                                <span className="secondary-name">
                                                                    {char.data.name}
                                                                </span>
                                                            )}
                                                        </>
                                                    ) : (
                                                        <span>{char.data?.name || '(Sin nombre)'}</span>
                                                    )}
                                                </div>
                                                <div className="char-details">
                                                    <span className="char-origin-chip">{origin}</span>
                                                    <span className="char-level-chip">
                                                        Nv. {char.data?.level || 1}
                                                    </span>
                                                </div>
                                            </div>
                                        </button>

                                        {isLocal && (
                                            <button
                                                type="button"
                                                onClick={(e) => onDelete(char.id, e)}
                                                title={
                                                    deletingId === char.id
                                                        ? 'Pulsa de nuevo para confirmar borrado'
                                                        : 'Eliminar ficha local'
                                                }
                                                aria-label={
                                                    deletingId === char.id
                                                        ? `Confirmar borrado de ${displayName}`
                                                        : `Eliminar ${displayName}`
                                                }
                                                className={`delete-btn ${deletingId === char.id ? 'confirm-mode' : ''}`}
                                            >
                                                {deletingId === char.id ? 'OK?' : '🗑️'}
                                            </button>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </div>
            </div>
        </aside>
    );
};
