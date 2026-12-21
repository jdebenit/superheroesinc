import { useEffect, useState } from 'react';
import Modal from './Modal';
import { TMT_HELP_SECTIONS, type TmtHelpSectionId } from '../utils/tmtHelp';
import './TmtHelpModal.css';

interface TmtHelpModalProps {
    isOpen: boolean;
    initialSection: TmtHelpSectionId;
    onClose: () => void;
}

export default function TmtHelpModal({
    isOpen,
    initialSection,
    onClose,
}: TmtHelpModalProps) {
    const [activeSectionId, setActiveSectionId] = useState<TmtHelpSectionId>(initialSection);

    useEffect(() => {
        if (isOpen) {
            setActiveSectionId(initialSection);
        }
    }, [isOpen, initialSection]);

    const currentSection =
        TMT_HELP_SECTIONS.find((s) => s.id === activeSectionId) || TMT_HELP_SECTIONS[0];

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="❓ Guía de uso — SHI Tactic Master Terminal"
            className="tmt-help-modal"
            contentStyle={{ maxWidth: '820px', width: '95%' }}
        >
            <div className="tmt-help-container">
                <div className="tmt-help-tabs" role="tablist" aria-label="Secciones de ayuda">
                    {TMT_HELP_SECTIONS.map((sec) => (
                        <button
                            key={sec.id}
                            type="button"
                            role="tab"
                            aria-selected={sec.id === currentSection.id}
                            className={`tmt-help-tab${sec.id === currentSection.id ? ' active' : ''}`}
                            onClick={() => setActiveSectionId(sec.id)}
                        >
                            <span>{sec.icon}</span>
                            <span>{sec.label}</span>
                        </button>
                    ))}
                </div>

                <div className="tmt-help-content" role="tabpanel">
                    <div className="tmt-help-hero">
                        <h4>
                            {currentSection.icon} {currentSection.title}
                        </h4>
                        <p>{currentSection.intro}</p>
                    </div>

                    <div className="tmt-help-grid">
                        {currentSection.tips.map((tip) => (
                            <div key={tip.title} className="tmt-help-card">
                                <div className="tmt-help-card-icon">{tip.icon}</div>
                                <div className="tmt-help-card-body">
                                    <h5>{tip.title}</h5>
                                    <p>{tip.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {currentSection.shortcuts && currentSection.shortcuts.length > 0 && (
                        <div className="tmt-help-shortcuts">
                            <h5>⌨️ Atajos útiles</h5>
                            <ul>
                                {currentSection.shortcuts.map((sc) => (
                                    <li key={sc.key}>
                                        <kbd>{sc.key}</kbd>
                                        <span>{sc.action}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>

                <div className="tmt-help-footer">
                    <span className="tmt-help-hint">
                        Consejo: puedes abrir esta guía en cualquier momento pulsando <kbd>?</kbd>
                    </span>
                    <button type="button" className="tmt-add-btn tmt-help-close-btn" onClick={onClose}>
                        Entendido
                    </button>
                </div>
            </div>
        </Modal>
    );
}
