import React, { useState } from 'react';
import { TECH_MODULES, type TechModuleDefinition } from '../../../data/techModules';
import { TechModuleDetailModal } from '../../shared/CatalogDetailModals';

interface TechModulesSectionProps {
    techModules: any[];
}

export const TechModulesSection: React.FC<TechModulesSectionProps> = ({ techModules }) => {
    const [selectedModule, setSelectedModule] = useState<TechModuleDefinition | null>(null);

    const raw: any = techModules;
    const list = Array.isArray(raw)
        ? raw
        : Array.isArray(raw?.installed)
            ? raw.installed
            : Array.isArray(raw?.items)
                ? raw.items
                : [];

    if (list.length === 0) return null;

    return (
        <div className="sheet-section tech-modules">
            <div className="section-header">
                <h4>Módulos Tecnológicos</h4>
                {/* Calculate total cost just for display if needed, though usually included in global total */}
                <span className="cost">
                    ({list.reduce((acc: number, m: any) => acc + (m?.pcCost || 0), 0)} PCs)
                </span>
            </div>
            <ul className="clean-list">
                {list.map((module: any, idx: number) => {
                    const definition = TECH_MODULES.find(d => d.id === module.definitionId);
                    const type = definition?.type || 'General';

                    return (
                        <li key={`${module.id}-${idx}`} className="tech-module-item">
                            <div className="tech-module-row">
                                <span className="tech-module-name">
                                    {definition ? (
                                        <button
                                            type="button"
                                            className="sheet-catalog-link sheet-catalog-btn"
                                            onClick={() => setSelectedModule(definition)}
                                            title={`Ver detalles de "${definition.name}"`}
                                        >
                                            {module.name}
                                        </button>
                                    ) : (
                                        <span>{module.name}</span>
                                    )}
                                </span>

                                <span className={`tech-type-tag ${type === 'Mejora Interna' ? 'tech-type-internal' : 'tech-type-external'}`}>
                                    {type}
                                </span>

                                <div style={{ flexGrow: 1 }}></div>

                                {module.location && (
                                    <span className="tech-location">
                                        {module.location}
                                    </span>
                                )}

                                <span className="tech-cost">
                                    {module.pcCost} PC
                                </span>
                            </div>
                        </li>
                    );
                })}
            </ul>
            <TechModuleDetailModal module={selectedModule} onClose={() => setSelectedModule(null)} />
        </div>
    );
};
