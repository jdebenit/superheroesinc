import { useState, useEffect } from 'react';
import './TacticMasterTerminal.css';
import './CommonTerminal.css';
import { APP_VERSIONS } from '../../data/appVersions';
import TerminalHeader from './components/TerminalHeader';
import PersonajesScreen from './components/PersonajesScreen';
import CombateScreen from './components/CombateScreen';
import DetallesScreen from './components/DetallesScreen';
import ComparativaScreen from './components/ComparativaScreen';
import TmtHelpModal from './components/TmtHelpModal';
import { useTmtStore } from './hooks/useTmtStore';

type Screen = 'personajes' | 'combate' | 'detalles' | 'comparativa';

export default function TacticMasterTerminal() {
    const [screen, setScreen] = useState<Screen>('personajes');
    const [isHelpOpen, setIsHelpOpen] = useState(false);
    const {
        store, characters, groups,
        addCharacter, removeCharacter, updateCharacterRole, toggleCharacterGroup,
        addGroup, updateGroup, deleteGroup, updateCharacterInitiative, updateCharacterInitiativeMod,
        updateCharacterUsedActions, updateCharacterCombatNote, updateCharacterForm, updateCharacterStat, updateActiveCombatGroups, toggleCharacterVisibility,
        deleteCharacterHistoryEntry, updateDetails, updateCombatState, resetAllActions, resetCombat, resetStore,
        exportStore, importStore, importStoreFromUrl
    } = useTmtStore();

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const sessionUrl = params.get('session');
        if (!sessionUrl) return;

        // Limpia el parámetro de la URL para evitar recargar y sobreescribir al refrescar
        params.delete('session');
        const nextQuery = params.toString();
        const nextUrl = `${window.location.pathname}${nextQuery ? `?${nextQuery}` : ''}${window.location.hash}`;
        window.history.replaceState({}, '', nextUrl);

        void importStoreFromUrl(sessionUrl);
    }, [importStoreFromUrl]);

    useEffect(() => {
        const sessionName = store.details?.name;
        if (sessionName) {
            document.title = `${sessionName} | SHI TMT`;
        } else {
            document.title = "SHI Tactic Master Terminal";
        }
    }, [store.details?.name]);

    // Atajo global '?' para abrir la ayuda contextual (cuando no se escribe en un campo)
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key !== '?' || e.ctrlKey || e.metaKey || e.altKey) return;
            const target = e.target as HTMLElement | null;
            const tag = target?.tagName?.toLowerCase();
            if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
                return;
            }
            e.preventDefault();
            setIsHelpOpen((open) => !open);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);



    // El sistema de sincronización ahora se gestiona internamente en useTmtStore
    // mediante shi_tmt_channel y el evento 'storage'.

    return (
        <div className="tactic-terminal">
            <TerminalHeader
                title="SHI Tactic Master Terminal"
                version={APP_VERSIONS.TACTIC_MASTER_TERMINAL}
                onImport={(e) => {
                    const file = e.target.files?.[0];
                    if (file) importStore(file);
                    e.target.value = '';
                }}
                onExport={exportStore}
                onHelp={() => setIsHelpOpen(true)}
                onReset={() => window.confirm('¿Vaciar toda la sesión actual (personajes, grupos, combate y notas)?') && resetStore()}
                importLabel="Importar TMT"
                resetLabel="🗑️ Vaciar sesión"
                showCharacterSheet={false}
            />

            <div className="tmt-navbar-wrapper">
                <div className="tmt-nav">
                    <button
                        className={`tmt-nav-btn ${screen === 'personajes' ? 'active' : ''}`}
                        onClick={() => setScreen('personajes')}
                    >
                        🎭 Personajes {characters.length > 0 && <span className="tmt-nav-badge">{characters.length}</span>}
                    </button>
                    <button
                        className={`tmt-nav-btn ${screen === 'combate' ? 'active' : ''}`}
                        onClick={() => setScreen('combate')}
                    >
                        ⚔️ Combate <span className="tmt-nav-badge">A{store.currentRound || 1}</span>
                    </button>
                    <button
                        className={`tmt-nav-btn ${screen === 'comparativa' ? 'active' : ''}`}
                        onClick={() => setScreen('comparativa')}
                    >
                        📊 Comparativa
                    </button>
                    <button
                        className={`tmt-nav-btn ${screen === 'detalles' ? 'active' : ''}`}
                        onClick={() => setScreen('detalles')}
                    >
                        📝 Detalles
                    </button>
                </div>
                {store.details?.name && (
                    <div className="tmt-session-pill" title="Sesión activa">
                        📁 {store.details.name}
                    </div>
                )}
            </div>

            <main className="tmt-main-content">
                {screen === 'personajes' && (
                    <PersonajesScreen
                        characters={characters}
                        groups={groups}
                        onAddCharacter={addCharacter}
                        onRemove={removeCharacter}
                        onToggleRole={updateCharacterRole}
                        onToggleGroup={toggleCharacterGroup}
                        onAddGroup={addGroup}
                        onUpdateGroup={updateGroup}
                        onDeleteGroup={deleteGroup}
                    />
                )}
                {screen === 'combate' && (
                    <CombateScreen
                        characters={characters}
                        groups={groups}
                        activeGroupIds={store.activeCombatGroupIds || []}
                        details={store.details || { name: '', description: '', notes: '' }}
                        onUpdateDetails={updateDetails}
                        onUpdateActiveGroups={updateActiveCombatGroups}
                        onUpdateInitiative={updateCharacterInitiative}
                        onUpdateInitiativeMod={updateCharacterInitiativeMod}
                        onUpdateUsedActions={updateCharacterUsedActions}
                        onUpdateCombatNote={updateCharacterCombatNote}
                        onUpdateForm={updateCharacterForm}
                        onUpdateStat={updateCharacterStat}
                        onDeleteHistoryEntry={deleteCharacterHistoryEntry}
                        onResetAllActions={resetAllActions}
                        onResetCombat={resetCombat}
                        onToggleVisibility={toggleCharacterVisibility}
                        currentTurn={store.currentTurn || 0}
                        currentRound={store.currentRound || 1}
                        onUpdateCombatState={updateCombatState}
                    />
                )}


                {screen === 'detalles' && (
                    <DetallesScreen
                        details={store.details || { name: '', description: '', notes: '' }}
                        onUpdateDetails={updateDetails}
                    />
                )}
                {screen === 'comparativa' && (
                    <ComparativaScreen
                        characters={characters}
                        groups={groups}
                    />
                )}
            </main>

            <TmtHelpModal
                isOpen={isHelpOpen}
                initialSection={characters.length === 0 ? 'inicio' : screen}
                onClose={() => setIsHelpOpen(false)}
            />
        </div>
    );
}
