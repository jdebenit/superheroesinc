
import { useEffect, useState } from 'react';
import '../TacticPlayerTerminal.css';
import Modal from './Modal';

interface HistoryEntry {
    timestamp: string;
    type: 'health' | 'mental' | 'willpower' | 'chi';
    change: number;
    newValue: number;
    notes: string;
}

type HistoryFilter = 'all' | 'health' | 'mental' | 'willpower' | 'chi';

interface HistoryModalProps {
    show: boolean;
    type: HistoryFilter;
    characterName?: string;
    history: HistoryEntry[];
    onClose: () => void;
    onDeleteEntry: (entry: HistoryEntry) => void;
}

const TYPE_META: Record<'health' | 'mental' | 'willpower' | 'chi', { label: string; short: string; icon: string }> = {
    health: { label: 'Puntos de Vida', short: 'PV', icon: '❤️' },
    mental: { label: 'Equilibrio Mental', short: 'EQM', icon: '🧠' },
    willpower: { label: 'Voluntad', short: 'VLT', icon: '✨' },
    chi: { label: 'Chi', short: 'CHI', icon: '☯️' },
};

export default function HistoryModal({
    show,
    type,
    characterName,
    history,
    onClose,
    onDeleteEntry
}: HistoryModalProps) {
    const [activeFilter, setActiveFilter] = useState<HistoryFilter>(type);

    useEffect(() => {
        if (show) {
            setActiveFilter(type);
        }
    }, [show, type]);

    if (!show) return null;

    const isUnified = type === 'all';
    const title = isUnified
        ? `📜 Historial${characterName ? ` — ${characterName}` : ''}`
        : `Historial de ${TYPE_META[type].label}`;

    const filteredHistory = activeFilter === 'all'
        ? history
        : history.filter((entry) => entry.type === activeFilter);

    return (
        <Modal
            isOpen={show}
            onClose={onClose}
            title={title}
            className="history-modal"
        >
            <div className="history-modal-body">
                {isUnified && (
                    <div className="tmt-history-filter-tabs">
                        <button
                            type="button"
                            className={`tmt-history-tab${activeFilter === 'all' ? ' active' : ''}`}
                            onClick={() => setActiveFilter('all')}
                        >
                            Todos ({history.length})
                        </button>
                        {(['health', 'mental', 'willpower'] as const).map((key) => {
                            const count = history.filter((h) => h.type === key).length;
                            return (
                                <button
                                    key={key}
                                    type="button"
                                    className={`tmt-history-tab${activeFilter === key ? ' active' : ''}`}
                                    onClick={() => setActiveFilter(key)}
                                >
                                    {TYPE_META[key].icon} {TYPE_META[key].short} ({count})
                                </button>
                            );
                        })}
                    </div>
                )}

                {filteredHistory.length === 0 ? (
                    <div className="history-empty">No hay cambios registrados</div>
                ) : (
                    <div className="history-list">
                        {filteredHistory.map((entry, index) => {
                            const meta = TYPE_META[entry.type];
                            const isNegative = entry.type === 'chi' ? entry.change > 0 : entry.change < 0;
                            return (
                                <div key={`${entry.timestamp}-${index}`} className="history-entry">
                                    <div className="history-entry-header">
                                        {isUnified && (
                                            <span className={`tmt-history-type-badge ${entry.type}`}>
                                                {meta.icon} {meta.short}
                                            </span>
                                        )}
                                        <span className={`history-change ${isNegative ? 'negative' : 'positive'}`}>
                                            {entry.change > 0 ? '+' : ''}{entry.change}
                                        </span>
                                        <span className="history-new-value">→ {entry.newValue}</span>
                                        <span className="history-timestamp">
                                            {new Date(entry.timestamp).toLocaleString('es-ES', {
                                                day: '2-digit',
                                                month: '2-digit',
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </span>
                                    </div>
                                    {entry.notes && (
                                        <div className="history-notes">{entry.notes}</div>
                                    )}
                                    <button
                                        type="button"
                                        className="delete-entry-btn"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            if (confirm('¿Estás seguro de que quieres borrar esta entrada y revertir el cambio?')) {
                                                onDeleteEntry(entry);
                                            }
                                        }}
                                        title="Deshacer y borrar entrada"
                                    >
                                        🗑️
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </Modal>
    );
}
