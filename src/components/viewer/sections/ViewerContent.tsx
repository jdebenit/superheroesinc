import React, { useMemo } from 'react';
import type { StoredCharacter, ViewerToast } from '../types';
import CharacterSheet from '../../character/CharacterSheet';
import { adaptWebCharacter } from '../../../utils/characterAdapter';
import { getStatDisplayValue } from '../../../utils/characterCalculations';
import {
    getCharacterDisplayName,
    getInitials,
    normalizeCharacterIconUrl,
} from '../../../utils/characterDisplay';
import { extractPrimaryOrigin } from '../CharacterViewer';
import { ViewerToolbar } from './ViewerToolbar';

export interface ViewerContentProps {
    selectedCharacter?: StoredCharacter;
    onEditInWizard: () => void;
    onDownloadJson: () => void;
    onCloneToLocal: () => void;
    onCopyLink: () => void;
    onShowToast: (message: string, type?: ViewerToast['type']) => void;
}

export const ViewerContent: React.FC<ViewerContentProps> = ({
    selectedCharacter,
    onEditInWizard,
    onDownloadJson,
    onCloneToLocal,
    onCopyLink,
    onShowToast,
}) => {
    const adaptedCharacter = useMemo(
        () => (selectedCharacter ? adaptWebCharacter(selectedCharacter.data) : null),
        [selectedCharacter]
    );

    if (!selectedCharacter || !adaptedCharacter) {
        return (
            <div className="viewer-content">
                <div className="empty-viewer">
                    <div className="empty-icon" aria-hidden="true">📁</div>
                    <h3 className="empty-title">Selecciona un expediente</h3>
                    <p className="empty-text">
                        Elige una ficha del archivo oficial en el panel izquierdo o arrastra tus
                        propios archivos <code>.json</code> para inspeccionarlos al instante.
                    </p>
                </div>
            </div>
        );
    }

    const displayName = getCharacterDisplayName(adaptedCharacter);
    const originName = extractPrimaryOrigin(adaptedCharacter);
    const iconUrl = normalizeCharacterIconUrl(adaptedCharacter?.icon);
    const pv = getStatDisplayValue(adaptedCharacter?.combatstats?.['Puntos de Vida']);
    const em = getStatDisplayValue(adaptedCharacter?.combatstats?.['Equilibrio Mental']);
    const ini = getStatDisplayValue(adaptedCharacter?.combatstats?.['Iniciativa y Reflejos']);
    const actions = getStatDisplayValue(adaptedCharacter?.combatstats?.['Acciones por asalto']);

    return (
        <div className="viewer-content">
            {/* Cabecera de expediente + KPIs rápidos + Acciones */}
            <div className="content-header-card">
                <div className="content-header-top">
                    <div className="content-identity">
                        <div
                            className={`content-avatar ${selectedCharacter.source === 'local' ? 'local' : 'web'}`}
                        >
                            {iconUrl ? (
                                <img src={iconUrl} alt={displayName} />
                            ) : (
                                getInitials(displayName)
                            )}
                        </div>
                        <div className="content-title-block">
                            <div className="content-badges">
                                <span
                                    className={`content-source-pill ${selectedCharacter.source === 'local' ? 'is-local' : 'is-web'}`}
                                >
                                    {selectedCharacter.source === 'web'
                                        ? 'ARCHIVO OFICIAL S.H.I.'
                                        : 'FICHA LOCAL'}
                                </span>
                                <span className="content-origin-pill">{originName}</span>
                                <span className="content-level-pill">
                                    Nivel {adaptedCharacter.level || 1}
                                </span>
                            </div>
                            <h2 className="content-title">{displayName}</h2>
                            {adaptedCharacter.alias && adaptedCharacter.name && (
                                <div className="content-subtitle">
                                    Identidad civil: {adaptedCharacter.name}
                                </div>
                            )}
                        </div>
                    </div>

                    {adaptedCharacter.meta?.version && (
                        <span className="version-badge" title="Versión del Generador">
                            {adaptedCharacter.meta.version}
                        </span>
                    )}
                </div>

                {/* KPIs rápidos de mesa */}
                <div className="kpi-strip">
                    <div className="kpi-item">
                        <span className="kpi-label">Puntos de Vida</span>
                        <span className="kpi-value">{pv}</span>
                    </div>
                    <div className="kpi-item">
                        <span className="kpi-label">Equilibrio Mental</span>
                        <span className="kpi-value">{em}</span>
                    </div>
                    <div className="kpi-item">
                        <span className="kpi-label">Iniciativa</span>
                        <span className="kpi-value">{ini}</span>
                    </div>
                    <div className="kpi-item">
                        <span className="kpi-label">Acciones / Asalto</span>
                        <span className="kpi-value">{actions}</span>
                    </div>
                </div>

                {/* Barra de acciones con trigger modal integrado */}
                <CharacterSheet
                    character={adaptedCharacter}
                    totalPCs={adaptedCharacter.totalCost}
                    mode="modal"
                    onShowToast={onShowToast}
                    renderTrigger={(openModal) => (
                        <ViewerToolbar
                            character={selectedCharacter}
                            onEditInWizard={onEditInWizard}
                            onDownloadJson={onDownloadJson}
                            onCloneToLocal={onCloneToLocal}
                            onCopyLink={onCopyLink}
                            onOpenFullscreen={openModal}
                            onShowToast={onShowToast}
                        />
                    )}
                />
            </div>

            {/* Ficha completa interactiva integrada */}
            <div className="inline-sheet-frame">
                <CharacterSheet
                    key={selectedCharacter.id}
                    character={adaptedCharacter}
                    totalPCs={adaptedCharacter.totalCost}
                    mode="inline"
                    onShowToast={onShowToast}
                />
            </div>
        </div>
    );
};
