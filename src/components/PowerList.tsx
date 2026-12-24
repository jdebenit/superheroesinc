import { useState, useMemo } from 'react';
import { POWERS, type Power } from '../data/powers';
import { POWERS_DETAILS } from '../data/powers/index';
import { PowerDetailModal } from './shared/CatalogDetailModals';
import {
  CatalogControls,
  CatalogInfoButton,
  normalizeSearchText,
  toggleMultiFilter,
  useCatalogSearchQuery,
  type CatalogViewMode,
} from './shared/CatalogControls';

const ORIGINS = [
  'Todos',
  'Alterado',
  'Mutante',
  'Guardian',
  'Vampírico',
  'Cósmico',
  'Divino',
  'Thals',
  'Sobrenatural',
];
const POWER_TYPES = ['Todos', 'Físico', 'Psíquico', 'Energético'];

export default function PowerList() {
  const [selectedOrigins, setSelectedOrigins] = useState<string[]>(['Todos']);
  const [selectedTypes, setSelectedTypes] = useState<string[]>(['Todos']);
  const [searchTerm, setSearchTerm] = useCatalogSearchQuery();
  const [showRangeTable, setShowRangeTable] = useState(false);
  const [viewMode, setViewMode] = useState<CatalogViewMode>('grid');
  const [selectedPower, setSelectedPower] = useState<Power | null>(null);

  const filteredPowers = useMemo(() => {
    const normalizedQuery = normalizeSearchText(searchTerm);
    return POWERS.filter((power) => {
      const matchesOrigin =
        selectedOrigins.includes('Todos') ||
        power.origins.some((origin) => selectedOrigins.includes(origin));

      const matchesType =
        selectedTypes.includes('Todos') ||
        power.types.some((type) => selectedTypes.includes(type));

      const matchesSearch =
        !normalizedQuery ||
        normalizeSearchText(power.name).includes(normalizedQuery) ||
        (power.options
          ? power.options.some((opt) =>
              normalizeSearchText(opt).includes(normalizedQuery),
            )
          : false);

      return matchesOrigin && matchesType && matchesSearch;
    });
  }, [selectedOrigins, selectedTypes, searchTerm]);

  return (
    <div className="catalog-list-container">
      <CatalogControls
        filters={[
          {
            label: 'Origen',
            options: ORIGINS,
            selected: selectedOrigins,
            onToggle: (origin) =>
              setSelectedOrigins((prev) => toggleMultiFilter(prev, origin)),
          },
          {
            label: 'Tipo',
            options: POWER_TYPES,
            selected: selectedTypes,
            onToggle: (type) =>
              setSelectedTypes((prev) => toggleMultiFilter(prev, type)),
            buttonVariant: 'type',
          },
        ]}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        searchPlaceholder="Buscar poder..."
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        extraViewControls={
          <button
            type="button"
            className="catalog-range-toggle"
            onClick={() => setShowRangeTable((prev) => !prev)}
          >
            {showRangeTable ? 'Ocultar Rangos' : 'Ver Tabla de Rangos'}
          </button>
        }
        belowControls={
          showRangeTable && (
            <div className="catalog-range-table-container">
              <table className="catalog-range-table">
                <thead>
                  <tr>
                    <th>Valor</th>
                    <th>Coste (PC)</th>
                    <th>Rango</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>01 - 20</td><td>1 PC</td><td>Bajo (11)</td></tr>
                  <tr><td>21 - 40</td><td>2 PC</td><td>Medio (21)</td></tr>
                  <tr><td>41 - 70</td><td>4 PC</td><td>Elevado (41)</td></tr>
                  <tr><td>71 - 95</td><td>8 PC</td><td>Alto (81)</td></tr>
                  <tr><td>96 - 100</td><td>10 PC</td><td>Cósmico (100)</td></tr>
                </tbody>
              </table>
              <p className="catalog-range-note">
                * Los poderes que aumentan características no usan esta tabla.
              </p>
            </div>
          )
        }
      />

      {viewMode === 'grid' ? (
        <div className="catalog-grid">
          {filteredPowers.map((power) => {
            const hasDetails = Boolean(POWERS_DETAILS[power.id]);
            return (
              <div key={power.name} className="catalog-card">
                <div className="catalog-card-header">
                  <h3>{power.name}</h3>
                  <CatalogInfoButton
                    hasDetails={hasDetails}
                    onClick={() => setSelectedPower(power)}
                    title={hasDetails ? 'Ver muestra de reglas' : 'Ver referencia del libro'}
                    ariaLabel={
                      hasDetails
                        ? `Ver detalles de ${power.name}`
                        : `Ver referencia del manual para ${power.name}`
                    }
                  />
                </div>
                <div className="catalog-card-details">
                  <span className="catalog-cost-badge compact">PC: {power.formula}</span>
                  {power.skillCalc && (
                    <span className="catalog-cost-badge compact">
                      Valor: {power.skillCalc}
                    </span>
                  )}
                  <div className="catalog-tags-stack">
                    <div className="catalog-tag-row">
                      {power.types.map((type) => (
                        <span key={type} className="catalog-tag type">
                          {type}
                        </span>
                      ))}
                    </div>
                    <div className="catalog-tag-row">
                      {power.origins.map((origin) => (
                        <span key={origin} className="catalog-tag origin">
                          {origin}
                        </span>
                      ))}
                    </div>
                  </div>
                  {power.book && (
                    <div className="catalog-source-tag">
                      📖 {power.book}
                      {power.page ? `, pág. ${power.page}` : ''}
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
                <th style={{ width: '25%' }}>Poder</th>
                <th style={{ width: '10%' }}>PCs</th>
                <th style={{ width: '15%' }}>Tipo</th>
                <th style={{ width: '40%' }}>Orígenes</th>
                <th style={{ width: '10%' }}>Valor</th>
              </tr>
            </thead>
            <tbody>
              {filteredPowers.map((power) => {
                const hasDetails = Boolean(POWERS_DETAILS[power.id]);
                return (
                  <tr key={power.name}>
                    <td className="catalog-col-name">
                      <div className="catalog-col-name-container">
                        <span>{power.name}</span>
                        <CatalogInfoButton
                          size="table"
                          hasDetails={hasDetails}
                          onClick={() => setSelectedPower(power)}
                          title={hasDetails ? 'Ver muestra de reglas' : 'Ver referencia del libro'}
                          ariaLabel={
                            hasDetails
                              ? `Ver detalles de ${power.name}`
                              : `Ver referencia del manual para ${power.name}`
                          }
                        />
                      </div>
                    </td>
                    <td className="catalog-col-mono">{power.formula}</td>
                    <td>
                      <div className="catalog-tag-row">
                        {power.types.map((type) => (
                          <span key={type} className="catalog-tag type tiny">
                            {type}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td>
                      <div className="catalog-tag-row">
                        {power.origins.map((origin) => (
                          <span key={origin} className="catalog-tag origin tiny">
                            {origin}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="catalog-col-mono">
                      {power.skillCalc ? power.skillCalc : 'N/A'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <PowerDetailModal
        power={selectedPower}
        onClose={() => setSelectedPower(null)}
      />
    </div>
  );
}
