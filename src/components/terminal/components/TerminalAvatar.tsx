import React from 'react';
import { getInitials, normalizeCharacterIconUrl } from '../../../utils/characterDisplay';

interface TerminalAvatarProps {
    icon?: string | null;
    name: string;
    className?: string;
    onClick?: () => void;
    title?: string;
}

export default function TerminalAvatar({
    icon,
    name,
    className = 'tmt-entity-avatar',
    onClick,
    title
}: TerminalAvatarProps) {
    const iconUrl = normalizeCharacterIconUrl(icon);

    return (
        <div
            className={className}
            onClick={onClick}
            style={onClick ? { cursor: 'pointer' } : undefined}
            title={title}
        >
            {iconUrl ? (
                <img src={iconUrl} alt={name} />
            ) : (
                <span>{getInitials(name)}</span>
            )}
        </div>
    );
}
