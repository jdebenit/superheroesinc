import { useState, useMemo } from 'react';
import { SPELLS, type Spell } from '../data/spells';
import { SPELLS_DETAILS } from '../data/spells/index';
import { SpellDetailModal } from './shared/CatalogDetailModals';
import {
  CatalogControls,
  CatalogInfoButton,
  normalizeSearchText,
  useCatalogSearchQuery,
  type CatalogViewMode,
} from './shared/CatalogControls';

type RequirementFilter = 'all' | 'with_req' | 'no_req';

const REQ_OPTIONS: { value: RequirementFilter; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'with_req', label: 'Con Requisitos' },
  { value: 'no_req', label: 'Sin Requisitos' },
];

export default function SpellList() {
  const [searchTerm, setSearchTerm] = useCatalogSearchQuery();
  const [viewMode, setViewMode] = useState<CatalogViewMode>('grid');
  const [reqFilter, setReqFilter] = useState<RequirementFilter>('all');
  const [selectedSpell, setSelectedSpell] = useState<Spell | null>(null);

  const filteredSpells = useMemo(() => {
    const normalizedQuery = normalizeSearchText(searchTerm);
    return SPELLS.filter((spell) => {
      const matchesSearch =
        !normalizedQuery ||
        normalizeSearchText(spell.name).includes(normalizedQuery);
      const matchesReq =
        reqFilter === 'all'
          ? true
          : reqFilter === 'with_req'
            ? spell.hasRequirements
            : !spell.hasRequirements;

      return matchesSearch && matchesReq;
    });
  }, [searchTerm, reqFilter]);

  return (
    <div className="catalog-list-container">
      <CatalogControls
        filters={[
          {
            label: 'Requisitos',
            options: REQ_OPTIONS,
            selected: [reqFilter],
            onToggle: (value) => setReqFilter(value as RequirementFilter),
          },
        ]}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        searchPlaceholder="Buscar hechizo..."
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {viewMode === 'grid' ? (
        <div className="catalog-grid">
          {filteredSpells.map((spell) => {
            const hasDetails = Boolean(SPELLS_DETAILS[spell.id]);
            return (
              <div key={spell.name} className="catalog-card">
                <div className="catalog-card-header">
                  <h3>{spell.name}</h3>
                  <CatalogInfoButton
                    hasDetails={hasDetails}
                    onClick={() => setSelectedSpell(spell)}
                    title={hasDetails ? 'Ver muestra de reglas' : 'Ver referencia del libro'}
                    ariaLabel={
                      hasDetails
                        ? `Ver detalles de ${spell.name}`
                        : `Ver referencia del manual para ${spell.name}`
                    }
                  />
                </div>
                <div className="catalog-card-details">
                  <span className="catalog-cost-badge">
                    Coste: {spell.cost} EM por rango
                  </span>
                  <div className="catalog-meta-text">
                    <strong>Requisitos:</strong> {spell.requirements}
                  </div>
                  {spell.book && (
                    <div className="catalog-source-tag">
                      📖 {spell.book}
                      {spell.page ? `, pág. ${spell.page}` : ''}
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
                <th style={{ width: '30%' }}>Hechizo</th>
                <th style={{ width: '20%' }}>Coste</th>
                <th style={{ width: '50%' }}>Requisitos</th>
              </tr>
            </thead>
            <tbody>
              {filteredSpells.map((spell) => {
                const hasDetails = Boolean(SPELLS_DETAILS[spell.id]);
                return (
                  <tr key={spell.name}>
                    <td className="catalog-col-name">
                      <div className="catalog-col-name-container">
                        <span>{spell.name}</span>
                        <CatalogInfoButton
                          size="table"
                          hasDetails={hasDetails}
                          onClick={() => setSelectedSpell(spell)}
                          title={hasDetails ? 'Ver muestra de reglas' : 'Ver referencia del libro'}
                          ariaLabel={
                            hasDetails
                              ? `Ver detalles de ${spell.name}`
                              : `Ver referencia del manual para ${spell.name}`
                          }
                        />
                      </div>
                    </td>
                    <td className="catalog-col-mono">
                      {spell.cost} EM por rango
                    </td>
                    <td className="catalog-col-muted">{spell.requirements}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <SpellDetailModal
        spell={selectedSpell}
        onClose={() => setSelectedSpell(null)}
      />
    </div>
  );
}
