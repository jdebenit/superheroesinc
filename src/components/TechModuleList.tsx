import { useState, useMemo } from 'react';
import { TECH_MODULES, type TechModuleDefinition } from '../data/techModules';
import { TechModuleDetailModal } from './shared/CatalogDetailModals';
import {
  CatalogControls,
  CatalogInfoButton,
  normalizeSearchText,
  toggleMultiFilter,
  useCatalogSearchQuery,
  type CatalogViewMode,
} from './shared/CatalogControls';

const MODULE_TYPES = ['Todos', 'General', 'Mejora Interna'];

export default function TechModuleList() {
  const [selectedTypes, setSelectedTypes] = useState<string[]>(['Todos']);
  const [searchTerm, setSearchTerm] = useCatalogSearchQuery();
  const [viewMode, setViewMode] = useState<CatalogViewMode>('grid');
  const [selectedModule, setSelectedModule] =
    useState<TechModuleDefinition | null>(null);

  const filteredModules = useMemo(() => {
    const normalizedQuery = normalizeSearchText(searchTerm);
    return TECH_MODULES.filter((module) => {
      const type = module.type || 'General';

      const matchesType =
        selectedTypes.includes('Todos') || selectedTypes.includes(type);

      const matchesSearch =
        !normalizedQuery ||
        normalizeSearchText(module.name).includes(normalizedQuery) ||
        (module.description
          ? normalizeSearchText(module.description).includes(normalizedQuery)
          : false);

      return matchesType && matchesSearch;
    });
  }, [selectedTypes, searchTerm]);

  return (
    <div className="catalog-list-container">
      <CatalogControls
        filters={[
          {
            label: 'Tipo',
            options: MODULE_TYPES,
            selected: selectedTypes,
            onToggle: (type) =>
              setSelectedTypes((prev) => toggleMultiFilter(prev, type)),
          },
        ]}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        searchPlaceholder="Buscar módulo..."
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {viewMode === 'grid' ? (
        <div className="catalog-grid wide">
          {filteredModules.map((module) => {
            const type = module.type || 'General';
            const isInternal = type === 'Mejora Interna';
            return (
              <div key={module.id} className="catalog-card">
                <div className="catalog-card-header">
                  <h3>{module.name}</h3>
                  <CatalogInfoButton
                    hasDetails
                    onClick={() => setSelectedModule(module)}
                    title="Ver detalles y referencia del libro"
                    ariaLabel={`Ver detalles de ${module.name}`}
                  />
                </div>
                <div className="catalog-card-details">
                  <span className="catalog-cost-badge compact">
                    Coste: {module.cost} PC
                  </span>

                  <div className="catalog-tag-row">
                    <span
                      className={`catalog-tag ${isInternal ? 'type-internal' : 'type'}`}
                    >
                      {type}
                    </span>
                    {module.locations && module.locations.length > 0 && (
                      <span className="catalog-tag location">
                        {module.locations.join(', ')}
                      </span>
                    )}
                  </div>

                  {module.book && (
                    <div className="catalog-source-tag">
                      📖 {module.book}
                      {module.page ? `, pág. ${module.page}` : ''}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="catalog-table-wrapper">
          <table className="catalog-table">
            <thead>
              <tr>
                <th style={{ width: '35%' }}>Módulo</th>
                <th style={{ width: '15%' }}>Coste (PC)</th>
                <th style={{ width: '20%' }}>Tipo</th>
                <th style={{ width: '30%' }}>Localización</th>
              </tr>
            </thead>
            <tbody>
              {filteredModules.map((module) => {
                const type = module.type || 'General';
                const isInternal = type === 'Mejora Interna';
                return (
                  <tr key={module.id}>
                    <td className="catalog-col-name">
                      <div className="catalog-col-name-container">
                        <span>{module.name}</span>
                        <CatalogInfoButton
                          size="table"
                          hasDetails
                          onClick={() => setSelectedModule(module)}
                          title="Ver detalles y referencia del libro"
                          ariaLabel={`Ver detalles de ${module.name}`}
                        />
                      </div>
                    </td>
                    <td className="catalog-col-mono catalog-col-center">
                      {module.cost}
                    </td>
                    <td className="catalog-col-center">
                      <span
                        className={`catalog-tag tiny ${isInternal ? 'type-internal' : 'type'}`}
                      >
                        {type}
                      </span>
                    </td>
                    <td className="catalog-col-italic">
                      {module.locations ? module.locations.join(', ') : '-'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <TechModuleDetailModal
        module={selectedModule}
        onClose={() => setSelectedModule(null)}
      />
    </div>
  );
}
