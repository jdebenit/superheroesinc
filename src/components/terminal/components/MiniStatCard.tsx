

interface MiniStatCardProps {
    label: string;
    max: number;
    current: number;
    type: 'health' | 'mental' | 'willpower';
    onEdit: () => void;
    onViewHistory?: () => void;
    color?: string;
}

export default function MiniStatCard({
    label,
    max,
    current,
    type,
    onEdit,
    color
}: MiniStatCardProps) {
    const barFillClass = type === 'health' ? 'health' : (type === 'mental' ? 'mental' : 'willpower');
    const percentage = Math.max(0, Math.min(100, (current / (max || 1)) * 100));

    return (
        <div
            className="terminal-mini-stat-card"
            onClick={onEdit}
            title={`Clic para editar ${label}`}
            style={{ cursor: 'pointer' }}
        >
            <div className="mini-stat-header">
                <span className="mini-stat-label">{label}</span>
                <span className="mini-stat-values">
                    {current}/{max}
                </span>
            </div>
            <div className="terminal-stat-bar mini">
                <div
                    className={`terminal-stat-bar-fill ${barFillClass}`}
                    style={{ 
                        width: `${percentage}%`,
                        backgroundColor: color || undefined
                    }}
                />
            </div>
        </div>
    );
}

