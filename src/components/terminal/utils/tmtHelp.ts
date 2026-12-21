export type TmtHelpSectionId = 'inicio' | 'personajes' | 'combate' | 'comparativa' | 'detalles';

export interface TmtHelpTip {
    icon: string;
    title: string;
    description: string;
}

export interface TmtHelpSection {
    id: TmtHelpSectionId;
    label: string;
    icon: string;
    title: string;
    intro: string;
    tips: TmtHelpTip[];
    shortcuts?: Array<{ key: string; action: string }>;
}

export const TMT_HELP_SECTIONS: TmtHelpSection[] = [
    {
        id: 'inicio',
        label: 'Inicio rápido',
        icon: '🚀',
        title: 'Flujo recomendado en mesa',
        intro: 'La SHI Tactic Master Terminal (TMT) te permite preparar y dirigir combates sin papeles sueltos. Todo se guarda automáticamente en tu navegador.',
        tips: [
            {
                icon: '🌐',
                title: '1. Carga tus personajes en segundos',
                description: 'Usa "🌐 Desde la Web" en Personajes para importar héroes, genéricos y criaturas oficiales, "📂 Cargar JSON" para fichas del Generador, o entra desde una Aventura con "🎯 Cargar sesión en TMT".'
            },
            {
                icon: '🏷️',
                title: '2. Agrupa por escenas o bandos',
                description: 'Crea grupos (ej. "Escena 1", "Escuadrón Blitzkrieg", "Ejército Rojo") para filtrar en Combate solo a quienes participan en cada enfrentamiento.'
            },
            {
                icon: '⚔️',
                title: '3. Lanza iniciativas y controla el asalto',
                description: 'En Combate, filtra el grupo activo, pulsa "🎲 Iniciativas" y usa "Sig. Combatiente ▶" para avanzar turnos. Al cerrar la vuelta, las acciones se reinician automáticamente.'
            },
            {
                icon: '💾',
                title: '4. Exporta tu sesión',
                description: 'Pulsa "💾 Exportar JSON" en la barra superior para guardar una copia completa de la partida (personajes, grupos, daño actual, historial y notas) y recuperarla en otro equipo con "📥 Importar TMT".'
            }
        ],
        shortcuts: [
            { key: 'Esc', action: 'Cerrar cualquier ventana modal abierta' },
            { key: 'Enter', action: 'Confirmar cambios en modales de daño/edición o crear grupo' },
            { key: '?', action: 'Abrir esta guía de ayuda desde cualquier pantalla' }
        ]
    },
    {
        id: 'personajes',
        label: 'Personajes',
        icon: '🎭',
        title: 'Gestión de PJs, PNJs y Grupos',
        intro: 'Centraliza todos los protagonistas, enemigos y criaturas de tu sesión y organízalos en grupos reutilizables.',
        tips: [
            {
                icon: '🌐',
                title: 'Importar desde la Web + Copias numeradas',
                description: 'Filtra por Personajes, Genéricos o Criaturas. Si un PNJ o criatura ya está en sesión, pulsa "+ Copia" para añadir automáticamente "#2", "#3", etc. sin sobrescribir el primero.'
            },
            {
                icon: '🏷️',
                title: 'Grupos con colores, edición y filtro rápido',
                description: 'Pulsa "🏷️ Administrar Grupos" para crear, editar (✏️) o borrar etiquetas de color. Puedes asignar un grupo al importar desde la web, y usar la barra de búsqueda o pulsar un grupo para filtrar PJs y PNJs.'
            },
            {
                icon: '📋',
                title: 'Ficha completa y Tactic Player Terminal',
                description: 'Usa 📋 para inspeccionar la ficha completa (con poderes, hechizos, módulos y formas alternativas) o 🎮 para abrir ese personaje en una ventana de Tactic Player Terminal (TPT).'
            },
            {
                icon: '🧑‍🦸',
                title: 'Cambiar rol entre PJ y PNJ',
                description: 'El botón de rol te permite mover un personaje entre la lista de PJs y PNJs en cualquier momento sin perder sus grupos ni estadísticas.'
            }
        ]
    },
    {
        id: 'combate',
        label: 'Combate',
        icon: '⚔️',
        title: 'Tracker de Iniciativa y Vitales',
        intro: 'Controla el orden de actuación, las acciones por asalto, los puntos de vida, equilibrio mental, voluntad y defensas tácticas en tiempo real.',
        tips: [
            {
                icon: '🎲',
                title: 'Iniciativa automática o manual',
                description: 'Pulsa "🎲 Iniciativas" para tirar 1d100 + Base a todos los combatientes filtrados, el dado individual 🎲 en una fila, o escribe el valor a mano. El selector de estado (Sorprendido, Aturdido, Caído...) aplica el penalizador automáticamente.'
            },
            {
                icon: '●',
                title: 'Puntos de acción por asalto',
                description: 'Los círculos bajo el nombre indican las acciones del personaje. Haz clic para marcarlas como usadas. Al pulsar "🔄 Sig. Asalto" o completar la vuelta con "Sig. Combatiente ▶", se resetean.'
            },
            {
                icon: '❤️',
                title: 'Editar PV, EQM, Voluntad y ver Ficha o Historial',
                description: 'Haz clic en el nombre/avatar de cualquier combatiente para abrir su ficha completa, en PV/EQM/VLT para sumar o restar puntos, y en 📜 para ver el historial unificado (y deshacer cambios). Usa 🎮 solo si quieres abrir su Tactic Player Terminal.'
            },
            {
                icon: '🔄',
                title: 'Notas rápidas y Reiniciar combate',
                description: 'Cada combatiente tiene su campo de nota táctica, y en la cabecera de Combate puedes abrir 📝 Notas de sesión o pulsar 🔄 Reiniciar combate para restaurar todos los vitales al máximo y volver al Asalto 1 sin borrar personajes ni grupos.'
            },
            {
                icon: '👁️',
                title: 'Ocultar enemigos y sincronización con TPT',
                description: 'Usa 👁️ / 👁️‍🗨️ para ocultar PNJs sorpresa en la vista de combate del Tactic Player Terminal. Los cambios de PV, EQM y VLT se sincronizan en vivo entre pestañas del mismo navegador.'
            }
        ]
    },
    {
        id: 'comparativa',
        label: 'Comparativa',
        icon: '📊',
        title: 'Tabla Comparativa de Personajes',
        intro: 'Compara de un vistazo características, combate, defensas, habilidades (con bonificadores por nivel), poderes, hechizos y módulos tecnológicos.',
        tips: [
            {
                icon: '⚡',
                title: 'Vistas rápidas (Presets)',
                description: 'Usa los presets de 1 clic: Combate (PV, EQM, Iniciativa y defensas), Pasivas / Exploración (PER, INT, VOL y habilidades perceptivas/sociales), Características, Poderes y Magia, o Personalizado.'
            },
            {
                icon: '🔎',
                title: 'Buscador de columnas, ordenación y máximos',
                description: 'Escribe en el buscador de columnas (ej. "Percepción" o "Mecánica") para buscar en todas las secciones a la vez. Haz clic en cualquier cabecera para ordenar de mayor a menor; el valor más alto de cada columna se resalta automáticamente.'
            }
        ]
    },
    {
        id: 'detalles',
        label: 'Detalles',
        icon: '📝',
        title: 'Información y Notas del Guionista',
        intro: 'Guarda el contexto de la partida y tus apuntes privados junto con el resto de la sesión.',
        tips: [
            {
                icon: '🏷️',
                title: 'Nombre de sesión y archivo exportado',
                description: 'El nombre que pongas en "Detalles" actualiza el título de la pestaña del navegador y se usa automáticamente para nombrar el archivo JSON al exportar.'
            },
            {
                icon: '🔒',
                title: 'Notas privadas persistentes',
                description: 'Tus notas del director se guardan localmente en tu navegador y se incluyen en la exportación JSON, sin mostrarse a los jugadores.'
            }
        ]
    }
];
