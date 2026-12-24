import React from 'react';
import type { StoredCharacter, ViewerToast } from '../types';
import { adaptWebCharacter } from '../../../utils/characterAdapter';
import { pushCharacterToTmt } from '../../terminal/utils/tmtStorage';
import Logger from '../../../utils/Logger';

export interface ViewerToolbarProps {
    character: StoredCharacter;
    onEditInWizard: () => void;
    onDownloadJson: () => void;
    onCloneToLocal: () => void;
    onCopyLink: () => void;
    onOpenFullscreen?: () => void;
    onShowToast: (message: string, type?: ViewerToast['type']) => void;
}

export const ViewerToolbar: React.FC<ViewerToolbarProps> = ({
    character,
    onEditInWizard,
    onDownloadJson,
    onCloneToLocal,
    onCopyLink,
    onOpenFullscreen,
    onShowToast,
}) => {
    const handleOpenTpt = () => {
        try {
            localStorage.setItem(
                'shi_tpt_character',
                JSON.stringify(adaptWebCharacter(character.data))
            );
            window.open('/recursos/tactic-player-terminal/', 'shi_tpt_terminal');
            onShowToast('Personaje enviado al Terminal del Jugador (TPT)', 'success');
        } catch (error) {
            Logger.error('Error sending character to terminal:', error);
            onShowToast('Error al enviar el personaje al terminal', 'error');
        }
    };

    const handleOpenTmt = () => {
        try {
            pushCharacterToTmt(adaptWebCharacter(character.data), 'pj');
            window.open('/recursos/tactic-master-terminal/', 'shi_tmt_terminal');
            onShowToast('Personaje añadido al Terminal del Guionista (TMT)', 'success');
        } catch (error) {
            Logger.error('Error sending character to TMT:', error);
            onShowToast('Error al enviar el personaje al TMT', 'error');
        }
    };

    return (
        <div className="viewer-actions">
            <button
                type="button"
                onClick={handleOpenTpt}
                className="viewer-button is-primary"
                title="Abrir en Tactic Player Terminal"
            >
                🎮 Abrir en TPT
            </button>
            <button
                type="button"
                onClick={handleOpenTmt}
                className="viewer-button is-primary"
                title="Enviar al Tactic Master Terminal"
            >
                🎯 Enviar a TMT
            </button>
            <button
                type="button"
                onClick={onEditInWizard}
                className="viewer-button is-accent"
                title="Abrir en el Generador de Fichas para editar"
            >
                🛠️ Editar en Wizard
            </button>
            {character.source === 'web' && (
                <button
                    type="button"
                    onClick={onCloneToLocal}
                    className="viewer-button is-neutral"
                    title="Guardar una copia editable en Mis Fichas"
                >
                    📋 Guardar en Mis Fichas
                </button>
            )}
            {character.source === 'web' && (
                <button
                    type="button"
                    onClick={onCopyLink}
                    className="viewer-button is-neutral"
                    title="Copiar enlace directo a esta ficha"
                >
                    🔗 Copiar enlace
                </button>
            )}
            {onOpenFullscreen && (
                <button
                    type="button"
                    onClick={onOpenFullscreen}
                    className="viewer-button is-neutral"
                    title="Abrir ficha en ventana modal ampliada"
                >
                    ⛶ Ampliar
                </button>
            )}
            <button
                type="button"
                onClick={onDownloadJson}
                className="viewer-button is-dark"
                title="Descargar ficha como archivo JSON"
            >
                ⬇️ JSON
            </button>
        </div>
    );
};
