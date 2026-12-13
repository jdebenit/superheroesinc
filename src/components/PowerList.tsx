import { useState, useMemo, useEffect } from 'react';
const normalizeSearchText = (text: string) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
import { POWERS, type Power, type PowerDetail } from '../data/powers';
import { POWERS_DETAILS } from '../data/powers/index';
import { BOOK_URLS } from '../data/spells';

interface SelectedPowerState extends Power {
  details?: PowerDetail;
}

const ORIGINS = ["Todos", "Alterado", "Mutante", "Guardian", "Vampírico", "Cósmico", "Divino", "Thals", "Sobrenatural"];
const POWER_TYPES = ["Todos", "Físico", "Psíquico", "Energético"];

export default function PowerList() {
  const [selectedOrigins, setSelectedOrigins] = useState<string[]>(["Todos"]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>(["Todos"]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showRangeTable, setShowRangeTable] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [selectedPower, setSelectedPower] = useState<SelectedPowerState | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPower(null);
      }
    };
    if (selectedPower) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedPower]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('q') || params.get('search');
      if (q) setSearchTerm(q);
    }
  }, []);

  const toggleOrigin = (origin: string) => {
    if (origin === "Todos") {
      setSelectedOrigins(["Todos"]);
      return;
    }

    let newOrigins = [...selectedOrigins];
    if (newOrigins.includes("Todos")) {
      newOrigins = [];
    }

    if (newOrigins.includes(origin)) {
      newOrigins = newOrigins.filter(o => o !== origin);
    } else {
      newOrigins.push(origin);
    }

    if (newOrigins.length === 0) {
      newOrigins = ["Todos"];
    }

    setSelectedOrigins(newOrigins);
  };

  const toggleType = (type: string) => {
    if (type === "Todos") {
      setSelectedTypes(["Todos"]);
      return;
    }

    let newTypes = [...selectedTypes];
    if (newTypes.includes("Todos")) {
      newTypes = [];
    }

    if (newTypes.includes(type)) {
      newTypes = newTypes.filter(t => t !== type);
    } else {
      newTypes.push(type);
    }

    if (newTypes.length === 0) {
      newTypes = ["Todos"];
    }

    setSelectedTypes(newTypes);
  };

  const filteredPowers = useMemo(() => {
    return POWERS.filter(power => {
      const matchesOrigin = selectedOrigins.includes("Todos") ||
        power.origins.some(origin => selectedOrigins.includes(origin));

      // Check if power has at least one of the selected types
      // power.types is PowerType[], selectedTypes is string[]
      const matchesType = selectedTypes.includes("Todos") ||
        power.types.some(type => selectedTypes.includes(type));

      const normalizedQuery = normalizeSearchText(searchTerm);
      const matchesSearch = !normalizedQuery ||
        normalizeSearchText(power.name).includes(normalizedQuery) ||
        (power.options ? power.options.some(opt => normalizeSearchText(opt).includes(normalizedQuery)) : false);

      return matchesOrigin && matchesType && matchesSearch;
    });
  }, [selectedOrigins, selectedTypes, searchTerm]);

  return (
    <div className="power-list-container">
      <div className="controls-section">
        <div className="filters-primary">
          <div className="filter-group">
            <span className="filter-label">Origen:</span>
            <div className="origin-buttons">
              {ORIGINS.map(origin => (
                <button
                  key={origin}
                  className={`filter-button origin ${selectedOrigins.includes(origin) ? 'active' : ''}`}
                  onClick={() => toggleOrigin(origin)}
                >
                  {origin}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <span className="filter-label">Tipo:</span>
            <div className="type-buttons">
              {POWER_TYPES.map(type => (
                <button
                  key={type}
                  className={`filter-button type ${selectedTypes.includes(type) ? 'active' : ''}`}
                  onClick={() => toggleType(type)}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="search-row">
            <input
              type="text"
              placeholder="Buscar poder..."
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="view-controls">
          <div className="view-toggles">
            <button
              className={`view-button ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              title="Vista en Cuadrícula"
            >
              ⊞
            </button>
            <button
              className={`view-button ${viewMode === 'table' ? 'active' : ''}`}
              onClick={() => setViewMode('table')}
              title="Vista en Tabla"
            >
              ≡
            </button>
          </div>
          <button
            className="range-toggle-button"
            onClick={() => setShowRangeTable(!showRangeTable)}
          >
            {showRangeTable ? "Ocultar Rangos" : "Ver Tabla de Rangos"}
          </button>
        </div>

        {showRangeTable && (
          <div className="range-table-container">
            <table className="range-table info-table">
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
            <p className="range-note">* Los poderes que aumentan características no usan esta tabla.</p>
          </div>
        )}
      </div>

      {viewMode === 'grid' ? (
        <div className="powers-grid">
          {filteredPowers.map((power) => {
            const hasDetails = Boolean(POWERS_DETAILS[power.id]);
            return (
              <div key={power.name} className="power-card">
                <div className="power-card-header">
                  <h3>{power.name}</h3>
                  <button
                    className={`power-info-button ${hasDetails ? 'has-details' : 'book-only'}`}
                    onClick={() => setSelectedPower({ ...power, details: POWERS_DETAILS[power.id] })}
                    title={hasDetails ? "Ver muestra de reglas" : "Ver referencia del libro"}
                    aria-label={hasDetails ? `Ver detalles de ${power.name}` : `Ver referencia del manual para ${power.name}`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="8"></circle>
                      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                  </button>
                </div>
                <div className="power-details">
                  <span className="power-cost">PC: {power.formula}</span>
                  {power.skillCalc && <span className="power-skillcalc">Valor: {power.skillCalc}</span>}
                  <div className="power-tags">
                    <div className="power-types">
                      {power.types.map(type => (
                        <span key={type} className="type-tag">{type}</span>
                      ))}
                    </div>
                    <div className="power-origins">
                      {power.origins.map(origin => (
                        <span key={origin} className="origin-tag">{origin}</span>
                      ))}
                    </div>
                  </div>
                  {power.book && (
                    <div className="power-source-tag">
                      📖 {power.book}{power.page ? `, pág. ${power.page}` : ''}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="powers-table-wrapper">
          <table className="powers-table">
            <thead>
              <tr>
                <th>Poder</th>
                <th>PCs</th>
                <th>Tipo</th>
                <th>Orígenes</th>
                <th>Valor</th>
              </tr>
            </thead>
            <tbody>
              {filteredPowers.map((power) => {
                const hasDetails = Boolean(POWERS_DETAILS[power.id]);
                return (
                  <tr key={power.name}>
                    <td className="col-name">
                      <div className="col-name-container">
                        <span>{power.name}</span>
                        <button
                          className={`power-info-button table-info-btn ${hasDetails ? 'has-details' : 'book-only'}`}
                          onClick={() => setSelectedPower({ ...power, details: POWERS_DETAILS[power.id] })}
                          title={hasDetails ? "Ver muestra de reglas" : "Ver referencia del libro"}
                          aria-label={hasDetails ? `Ver detalles de ${power.name}` : `Ver referencia del manual para ${power.name}`}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="8"></circle>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                          </svg>
                        </button>
                      </div>
                    </td>
                    <td className="col-cost">{power.formula}</td>
                    <td className="col-types">
                      <div className="table-types">
                        {power.types.map(type => (
                          <span key={type} className="type-tag tiny">{type}</span>
                        ))}
                      </div>
                    </td>
                    <td className="col-origins">
                      <div className="table-origins">
                        {power.origins.map(origin => (
                          <span key={origin} className="origin-tag tiny">{origin}</span>
                        ))}
                      </div>
                    </td>
                    <td className="col-skillcalc">{power.skillCalc ? power.skillCalc : "N/A"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {selectedPower && (
        <div className="power-modal-overlay" onClick={() => setSelectedPower(null)}>
          <div className="power-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="power-modal-header">
              <h2>{selectedPower.name}</h2>
              <button className="power-modal-close" onClick={() => setSelectedPower(null)}>&times;</button>
            </div>
            <div className="power-modal-body">
              <div className="power-modal-meta">
                <span className="power-modal-cost">PC: {selectedPower.formula}</span>
                {selectedPower.skillCalc && (
                  <span className="power-modal-skill"><strong>Valor:</strong> {selectedPower.skillCalc}</span>
                )}
                {selectedPower.book && (
                  <span className="power-modal-source">
                    📖 <strong>Fuente:</strong> {selectedPower.book}
                    {selectedPower.page ? ` (pág. ${selectedPower.page})` : ''}
                  </span>
                )}
              </div>

              {selectedPower.details ? (
                <>
                  <div className="power-modal-description">
                    {selectedPower.details.description.split('\n\n').map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                  {selectedPower.details.ranks && selectedPower.details.ranks.length > 0 && (
                    <div className="power-modal-ranks">
                      <h4>Rangos</h4>
                      <ul className="power-modal-ranks-list">
                        {selectedPower.details.ranks.map((r, i) => (
                          <li key={i} className="power-modal-rank-item">
                            <span className="power-rank-badge">{r.level}</span>
                            <p className="power-rank-text">{r.text}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {selectedPower.details.important && (
                    <div className="power-modal-important">
                      <h4>Importante</h4>
                      <p>{selectedPower.details.important}</p>
                    </div>
                  )}
                  {selectedPower.details.uncontrolled && (
                    <div className="power-modal-uncontrolled">
                      <h4>Descontrol</h4>
                      <p>{selectedPower.details.uncontrolled}</p>
                    </div>
                  )}
                  {(selectedPower.details.positiveExamples || selectedPower.details.negativeExamples) && (
                    <div className="power-modal-custom">
                      <h4>Personalización</h4>
                      {selectedPower.details.positiveExamples && (
                        <p><strong>Ejemplos positivos:</strong> {selectedPower.details.positiveExamples}</p>
                      )}
                      {selectedPower.details.negativeExamples && (
                        <p><strong>Ejemplos negativos:</strong> {selectedPower.details.negativeExamples}</p>
                      )}
                    </div>
                  )}
                  <div className="power-modal-book-footer">
                    <span>Muestra oficial del manual.</span>
                    <a
                      href={BOOK_URLS[selectedPower.book || "Superhéroes INC. Tercera Edición"] || BOOK_URLS["Superhéroes INC. Tercera Edición"]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="power-modal-book-link"
                    >
                      Ver manual oficial →
                    </a>
                  </div>
                </>
              ) : (
                <div className="power-modal-book-cta">
                  <h4>📖 Disponible en el manual oficial</h4>
                  <p>
                    La descripción completa, reglas de aplicación y tabla de efectos de{" "}
                    <strong>{selectedPower.name}</strong> forman parte de los manuales oficiales de{" "}
                    <strong>Superhéroes INC.</strong>
                  </p>
                  <div className="power-modal-cta-actions">
                    <a
                      href={BOOK_URLS[selectedPower.book || "Superhéroes INC. Tercera Edición"] || BOOK_URLS["Superhéroes INC. Tercera Edición"]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="power-modal-cta-btn"
                    >
                      Conseguir {selectedPower.book || "Superhéroes INC. Tercera Edición"} →
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`

        .power-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 0.75rem;
          margin-bottom: 0.5rem;
        }

        .power-card-header h3 {
          margin: 0;
        }

        .col-name-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
        }

        .power-info-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          border: 2px solid #cbd5e1;
          background: #f8fafc;
          color: #475569;
          cursor: pointer;
          flex-shrink: 0;
          transition: all 0.2s ease;
        }

        .power-info-button.table-info-btn {
          width: 26px;
          height: 26px;
        }

        .power-info-button.has-details {
          background: var(--color-primary, #c41e3a);
          color: #fff;
          border-color: var(--color-secondary, #000);
        }

        .power-info-button:hover {
          background: var(--color-secondary, #000);
          color: #fff;
          border-color: var(--color-secondary, #000);
          transform: scale(1.06);
        }

        .power-source-tag {
          font-size: 0.78rem;
          color: #475569;
          margin-top: 0.45rem;
        }

        .power-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 1rem;
        }

        .power-modal-content {
          background: #fff;
          border: 4px solid var(--color-secondary, #000);
          box-shadow: 10px 10px 0px var(--color-secondary, #000);
          max-width: 650px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          border-radius: 8px;
        }

        .power-modal-header {
          background: var(--color-secondary, #1a1a1a);
          color: #fff;
          padding: 1.1rem 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
        }

        .power-modal-header h2 {
          color: #ffffff;
          margin: 0;
          font-size: 1.5rem;
        }

        .power-modal-close {
          background: none;
          border: none;
          color: #fff;
          font-size: 2rem;
          line-height: 1;
          cursor: pointer;
        }

        .power-modal-body {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .power-modal-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.75rem;
          padding-bottom: 1rem;
          border-bottom: 2px dashed #e2e8f0;
        }

        .power-modal-cost {
          font-weight: bold;
          background: #ffe066;
          border: 2px solid var(--color-secondary, #000);
          color: #000;
          padding: 0.3rem 0.6rem;
          border-radius: 4px;
          font-size: 0.9rem;
          box-shadow: 2px 2px 0px var(--color-secondary, #000);
        }

        .power-modal-skill {
          font-size: 0.95rem;
          color: #334155;
        }

        .power-modal-source {
          font-size: 0.9rem;
          color: #334155;
          background: #f1f5f9;
          padding: 0.25rem 0.6rem;
          border-radius: 4px;
          border: 1px solid #cbd5e1;
        }

        .power-modal-description {
          font-size: 1rem;
          line-height: 1.6;
          color: #1e293b;
          background: #f8fafc;
          padding: 1rem;
          border-left: 4px solid var(--color-primary, #c41e3a);
          border-radius: 0 6px 6px 0;
        }

        .power-modal-description p {
          margin: 0 0 0.75rem 0;
        }

        .power-modal-description p:last-child {
          margin-bottom: 0;
        }

        .power-modal-ranks h4,
        .power-modal-important h4,
        .power-modal-uncontrolled h4,
        .power-modal-custom h4 {
          margin: 0 0 0.65rem 0;
          font-family: var(--font-comic, sans-serif);
          color: var(--color-secondary, #000);
          font-size: 1.1rem;
          text-transform: uppercase;
        }

        .power-modal-ranks-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        .power-modal-rank-item {
          display: flex;
          gap: 0.75rem;
          align-items: flex-start;
          background: #f8fafc;
          border: 2px solid #e2e8f0;
          padding: 0.7rem 0.85rem;
          border-radius: 6px;
        }

        .power-rank-badge {
          background: var(--color-secondary, #1a1a1a);
          color: #fff;
          font-weight: 700;
          font-size: 0.75rem;
          text-transform: uppercase;
          padding: 0.2rem 0.55rem;
          border-radius: 4px;
          min-width: 72px;
          text-align: center;
          flex-shrink: 0;
        }

        .power-rank-text {
          margin: 0;
          font-size: 0.93rem;
          line-height: 1.5;
          color: #334155;
        }

        .power-modal-important {
          background: #fefce8;
          border: 2px solid #facc15;
          padding: 0.9rem 1rem;
          border-radius: 6px;
        }

        .power-modal-important p {
          margin: 0;
          font-size: 0.93rem;
          line-height: 1.5;
          color: #713f12;
        }

        .power-modal-uncontrolled {
          background: #fef2f2;
          border: 2px solid #fca5a5;
          padding: 0.9rem 1rem;
          border-radius: 6px;
        }

        .power-modal-uncontrolled h4 {
          color: #991b1b;
        }

        .power-modal-uncontrolled p {
          margin: 0;
          font-size: 0.93rem;
          line-height: 1.5;
          color: #7f1d1d;
        }

        .power-modal-custom {
          background: #f0fdf4;
          border: 2px solid #bbf7d0;
          padding: 0.9rem 1rem;
          border-radius: 6px;
        }

        .power-modal-custom h4 {
          color: #166534;
        }

        .power-modal-custom p {
          margin: 0 0 0.5rem 0;
          font-size: 0.92rem;
          line-height: 1.5;
          color: #14532d;
        }

        .power-modal-custom p:last-child {
          margin-bottom: 0;
        }

        .power-modal-book-footer {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 0.75rem;
          padding-top: 0.9rem;
          border-top: 1px dashed #cbd5e1;
          font-size: 0.88rem;
          color: #475569;
        }

        .power-modal-book-link {
          color: var(--color-primary, #c41e3a);
          font-weight: 700;
          text-decoration: underline;
          text-underline-offset: 3px;
        }

        .power-modal-book-cta {
          background: var(--color-background, #f4f1e8);
          border: 2px solid var(--color-secondary, #000);
          border-left: 5px solid var(--color-primary, #c41e3a);
          padding: 1.25rem;
          border-radius: 6px;
        }

        .power-modal-book-cta h4 {
          margin: 0 0 0.6rem 0;
          font-family: var(--font-comic, sans-serif);
          color: var(--color-secondary, #000);
          font-size: 1.15rem;
        }

        .power-modal-book-cta p {
          margin: 0 0 0.75rem 0;
          font-size: 0.95rem;
          line-height: 1.55;
          color: #1e293b;
        }

        .power-modal-cta-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-top: 1rem;
        }

        .power-modal-cta-btn {
          display: inline-block;
          background: var(--color-primary, #c41e3a);
          color: #fff;
          padding: 0.6rem 1.1rem;
          font-weight: 700;
          font-size: 0.9rem;
          text-decoration: none;
          border: 2px solid var(--color-secondary, #000);
          box-shadow: 3px 3px 0px var(--color-secondary, #000);
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }

        .power-modal-cta-btn:hover {
          transform: translateY(-1px);
          box-shadow: 4px 4px 0px var(--color-secondary, #000);
          color: #fff;
        }

        .power-list-container {
          font-family: var(--font-body, system-ui, sans-serif);
          max-width: 1200px;
          margin: 0 auto;
        }
        
        .controls-section {
          margin-bottom: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          background: #fff;
          padding: 1.5rem;
          border: 2px solid var(--color-secondary, #000);
          box-shadow: 4px 4px 0px rgba(0,0,0,0.1);
        }

        .filters-primary {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
        }

        .filter-group {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }

        .filter-label {
            font-weight: bold;
            font-family: var(--font-comic, sans-serif);
            font-size: 1.1rem;
            color: var(--color-primary, #000);
        }

        .origin-buttons, .type-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .filter-button {
          padding: 0.5rem 1rem;
          border: 2px solid var(--color-secondary, #000);
          background: white;
          font-family: var(--font-comic, sans-serif);
          cursor: pointer;
          font-weight: bold;
          transition: all 0.2s;
          border-radius: 20px;
          font-size: 0.9rem;
        }

        .filter-button:hover {
          background: #f5f5f5;
          transform: translateY(-1px);
        }

        .filter-button.active {
          background: var(--color-secondary, #000);
          color: white;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }

        /* Type buttons specific style if needed, e.g. slightly different active color */
        .filter-button.type.active {
            background: #4a4a4a; /* Slightly lighter grey or primary color? */
        }

        .search-row {
          display: flex;
          justify-content: center;
          width: 100%;
          margin-top: 0.5rem;
        }

        .search-input {
          padding: 0.8rem 1.2rem;
          border: 2px solid var(--color-secondary, #000);
          font-family: var(--font-body, sans-serif);
          width: 100%;
          border-radius: 8px;
          font-size: 1rem;
        }

        .view-controls {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 1rem;
            border-top: 1px solid #eee;
            padding-top: 1rem;
        }

        .view-toggles {
            display: flex;
            gap: 0.5rem;
        }

        .view-button {
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 2px solid var(--color-secondary, #000);
            background: white;
            cursor: pointer;
            font-size: 1.2rem;
            border-radius: 8px;
            transition: all 0.2s;
        }

        .view-button.active {
            background: var(--color-secondary, #000);
            color: white;
        }

        .range-toggle-button {
          padding: 0.6rem 1.2rem;
          background: var(--color-primary, #f00);
          color: white;
          border: 2px solid var(--color-secondary, #000);
          font-family: var(--font-comic, sans-serif);
          cursor: pointer;
          font-weight: bold;
          box-shadow: 2px 2px 0px var(--color-secondary, #000);
          border-radius: 8px;
          font-size: 0.9rem;
          transition: all 0.2s;
        }

        .range-toggle-button:hover {
            transform: translateY(-1px);
            box-shadow: 3px 3px 0px var(--color-secondary, #000);
        }
        
        .range-table-container {
          background: #f9f9f9;
          border: 2px solid var(--color-secondary);
          padding: 1rem;
          max-width: 600px;
          margin: 1rem auto 0;
          border-radius: 8px;
        }

        .range-table {
          width: 100%;
          border-collapse: collapse;
          font-family: var(--font-mono, monospace);
        }

        .range-table th, .range-table td {
          border: 1px solid #ddd;
          padding: 0.6rem;
          text-align: center;
        }

        .range-table th {
          background: #eee;
          font-weight: bold;
        }

        .range-note {
          font-size: 0.8rem;
          color: #666;
          margin-top: 0.5rem;
          font-style: italic;
          text-align: center;
        }

        .powers-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.5rem;
        }

        .power-card {
          border: 2px solid var(--color-secondary, #000);
          padding: 1.2rem;
          background: white;
          box-shadow: 4px 4px 0px rgba(0,0,0,0.1);
          display: flex;
          flex-direction: column;
          gap: 1rem;
          border-radius: 8px;
          transition: transform 0.2s;
        }

        .power-card:hover {
            transform: translateY(-2px);
            box-shadow: 6px 6px 0px rgba(0,0,0,0.1);
        }

        .power-card h3 {
          margin: 0;
          font-family: var(--font-comic, sans-serif);
          color: var(--color-primary, #000);
          border-bottom: 2px solid #f0f0f0;
          padding-bottom: 0.5rem;
          font-size: 1.2rem;
        }

        .power-details {
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }

        .power-cost {
          font-weight: bold;
          color: #444;
          background: #f0f0f0;
          padding: 0.2rem 0.4rem;
          border-radius: 4px;
          align-self: flex-start;
          font-size: 0.7rem;
        }

        .power-skillcalc {
          font-weight: bold;
          color: #444;
          background: #f0f0f0;
          padding: 0.2rem 0.4rem;
          border-radius: 4px;
          align-self: flex-start;
          font-size: 0.7rem;
        }

        .power-tags {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }

        .power-types, .power-origins, .table-origins, .table-types {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
        }

        .origin-tag {
          font-size: 0.75rem;
          padding: 0.2rem 0.6rem;
          background: #e8e8e8;
          border: 1px solid #ccc;
          border-radius: 12px;
          font-weight: 500;
        }
        
        .type-tag {
          font-size: 0.75rem;
          padding: 0.2rem 0.6rem;
          background: #e3f2fd; /* Light blue for types */
          border: 1px solid #90caf9;
          color: #1565c0;
          border-radius: 12px;
          font-weight: 600;
        }

        .origin-tag.tiny, .type-tag.tiny {
            font-size: 0.7rem;
            padding: 0.1rem 0.4rem;
        }

        /* Table View Styles */
        .powers-table-wrapper {
            overflow-x: auto;
            border: 2px solid var(--color-secondary, #000);
            border-radius: 8px;
            box-shadow: 4px 4px 0px rgba(0,0,0,0.1);
            background: white;
        }

        .powers-table {
            width: 100%;
            border-collapse: collapse;
            text-align: left;
        }

        .powers-table th {
            background: var(--color-secondary, #000);
            color: white;
            padding: 1rem;
            font-family: var(--font-comic, sans-serif);
            letter-spacing: 0.5px;
        }

        .powers-table td {
            padding: 0.8rem 1rem;
            border-bottom: 1px solid #eee;
        }

        .powers-table tr:last-child td {
            border-bottom: none;
        }

        .powers-table tr:hover {
            background-color: #f9f9f9;
        }

        .col-name {
            font-weight: bold;
            color: var(--color-primary, #000);
            width: 25%;
        }

        .col-cost {
            font-family: var(--font-mono, monospace);
            color: #444;
            width: 10%;
        }

        .col-skillcalc {
            font-family: var(--font-mono, monospace);
            color: #444;
            width: 10%;
        }
        
        .col-types {
            width: 15%;
        }
        
        .col-origins {
            width: 40%;
        }

        @media (max-width: 768px) {
            .controls-section {
                padding: 1rem;
            }
            .view-controls {
                flex-direction: column;
                align-items: stretch;
            }
            .view-toggles {
                justify-content: center;
            }
        }
      `}</style>
    </div>
  );
}
