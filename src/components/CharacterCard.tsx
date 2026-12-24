import React from 'react';
import './CharacterCard.css';

interface CharacterCardProps {
    slug: string;
    compact?: boolean;
    data: {
        name: string;
        alias?: string;
        description: string;
        image?: string;
        source?: string;
        rpgId?: string;
        tags?: string[];
    };
}

const HIDDEN_COMPACT_TAGS = new Set(['Genérico', 'Principal', 'Secundario']);

const CharacterCard: React.FC<CharacterCardProps> = ({ slug, data, compact = false }) => {
    const displayName = data.alias || data.name;
    const secondaryName = data.alias && data.alias !== data.name ? data.name : null;

    if (compact) {
        const visibleTags = (data.tags || [])
            .filter(t => !HIDDEN_COMPACT_TAGS.has(t))
            .slice(0, 3);

        return (
            <a href={`/personajes/${slug}/`} className="character-card-compact">
                {data.image && (
                    <img
                        src={data.image}
                        alt={displayName}
                        className="compact-avatar"
                        width={64}
                        height={64}
                        loading="lazy"
                        decoding="async"
                    />
                )}
                <div className="compact-body">
                    <div className="compact-header">
                        <div className="compact-titles">
                            <h2 className="compact-name">{displayName}</h2>
                            {secondaryName && (
                                <span className="compact-realname">{secondaryName}</span>
                            )}
                        </div>
                        {data.rpgId && (
                            <span className="compact-rpg-badge" title="Ficha RPG disponible">
                                🎲 FICHA
                            </span>
                        )}
                    </div>

                    <p className="compact-desc">{data.description}</p>

                    {(visibleTags.length > 0 || data.source) && (
                        <div className="compact-footer">
                            {visibleTags.length > 0 && (
                                <div className="compact-tags">
                                    {visibleTags.map(tag => (
                                        <span key={tag} className="compact-tag">{tag}</span>
                                    ))}
                                </div>
                            )}
                            {data.source && (
                                <span className="compact-source">{data.source}</span>
                            )}
                        </div>
                    )}
                </div>
            </a>
        );
    }

    return (
        <a href={`/personajes/${slug}/`} className="character-card">
            <div className="card-inner">
                <div className="card-front">
                    {data.rpgId && (
                        <div className="rpg-badge" title="Ficha RPG disponible">
                            🎲 FICHA
                        </div>
                    )}
                    {data.image ? (
                        <img
                            src={data.image}
                            alt={displayName}
                            className="char-image"
                            width={400}
                            height={340}
                            loading="lazy"
                            decoding="async"
                        />
                    ) : (
                        <div className="placeholder-image classified-container">
                            <div className="classified-content">
                                <span className="classified-stamp">
                                    CLASIFICADO
                                </span>
                                <span className="classified-sub">
                                    SOLO OJOS AUTORIZADOS
                                </span>
                            </div>
                        </div>
                    )}
                    <h2 className="char-name">
                        {displayName}
                    </h2>
                </div>
                <div className="card-back">
                    <h3>{data.name}</h3>
                    <p className="char-desc">
                        {data.description.slice(0, 150)}
                        {data.description.length > 150 ? "..." : ""}
                    </p>

                    {data.source && (
                        <p className="char-source">{data.source}</p>
                    )}
                </div>
            </div>
        </a>
    );
};

export default CharacterCard;
