---
title: "Hijos del Eje"
subtitle: "Escenario de supervillanos y viaje temporal en la batalla de Stalingrado"
saga: "Saga Guerras Gamadas"
description: "Un portal de huida fallido en el año 2000 arroja al Escuadrón Blitzkrieg al Stalingrado del 13 de diciembre de 1942, en mitad de un experimento arcano-tecnológico de Heinrich Krauss y un asalto soviético dieselpunk."
draft: true
players: "4–6 jugadores"
duration: "1 sesión (2–3 h)"
tone: "Supervillanos · Pulp bélico / Dieselpunk"
setting: "Stalingrado, 13 de diciembre de 1942"
contentWarning: "Partida de supervillanos en clave pulp y ficción histórica ambientada en la Segunda Guerra Mundial. Conviene acordar previamente los límites y el tono de la mesa antes de jugar."
pregeneratedGroup:
  name: "Escuadrón Blitzkrieg"
  url: "/lore/grupos/escuadron-blitzkrieg/"
pregeneratedPjs:
  - slug: "drache"
    role: "Líder del Escuadrón Blitzkrieg (Año 2000)"
    agenda: "Mantener el control del escuadrón a cualquier precio y decidir si volver a su época o aprovechar la tecnología de 1942 para hacerse con el poder."
  - slug: "wirbelsturm"
    role: "Escuadrón Blitzkrieg (Año 2000)"
    agenda: "Desprecia a sus compañeros y busca una salida o una ventaja personal; no dudará en sabotear a los agentes del Reich si le estorban."
  - slug: "blinker"
    role: "Escuadrón Blitzkrieg · Teleportadora (Año 2000)"
    agenda: "Su portal ha provocado el salto temporal; teme la furia de Wirbelsturm y necesita reparar la necromáquina para volver a casa viva."
  - slug: "lowe"
    role: "Escuadrón Blitzkrieg (Año 2000)"
    agenda: "Fuerza bruta del equipo, dividido entre la lealtad a Drache y la fascinación por el combate abierto en Stalingrado."
  - slug: "schwarze-walküre"
    role: "Irmgard Weiss · Arcanista del Proyecto Schwelle (1942)"
    optional: true
    agenda: "Su magia necronáutica alimenta Die Schwelle (basada en su propio Contenedor de Alma). Quiere sostener el vínculo entre esferas y proteger a Krauss; desconfía de los intrusos del futuro."
  - slug: "eisengeist"
    role: "Klaus Richter · Guardia del Proyecto Schwelle (1942)"
    optional: true
    agenda: "Unido a su cuerpo reconstruido mediante el Contenedor de Alma de Irmgard Weiss. Cumple órdenes para defender el complejo y a Valquiria Negra; chocará frontalmente con Blitzkrieg si intentan sabotear Die Schwelle o huir."
npcs:
  - name: "Heinrich Krauss"
    type: "pnj"
    role: "Investigador de la Ahnenerbe · Director del Proyecto Schwelle"
    summary: "Ocultista bávaro obsesionado con abrir un paso estable entre esferas mediante Die Schwelle. No es combatiente, pero es clave para entender y reparar la máquina."
  - name: "Mecatanque Soviético"
    type: "criatura"
    role: "Blindado caminante dieselpunk (Escena 3)"
    loreUrl: "/lore/criaturas/mecatanque/"
    stats: "PV 220 · DA Físico 150 · Cañón 1d100+75 · 2 acc."
    summary: "Cruza el Volga helado en el clímax para arrasar la instalación. Su núcleo energético puede servir para realimentar Die Schwelle."
  - name: "Tropas y Blindados del Ejército Rojo"
    type: "amenaza"
    role: "Asalto convencional (Escena 2)"
    stats: "Oleadas de infantería, francotiradores, T-34 y apoyo aéreo"
    summary: "Mantienen la presión constante sobre el complejo y obligan a los PJs a actuar bajo fuego enemigo."
  - name: "Superequipo Soviético (1942)"
    type: "amenaza"
    role: "Refuerzo metahumano opcional (Escenas 2–3)"
    optional: true
    summary: "Recurso para escalar el combate si la mesa tiene 6 jugadores o si Blitzkrieg y los agentes del Reich empiezan a pelear entre sí."
checklist:
  - "Introducir el robo fallido del año 2000 y el salto por el portal anómalo de Blinker"
  - "Presentación en la instalación secreta de Krauss (13 dic. 1942) con Valquiria Negra y Eisengeist"
  - "Revelar el estado crítico de Die Schwelle («el Umbral») y la falta de energía necronáutica"
  - "Asalto soviético: infantería, tanques y apoyo aéreo"
  - "Entrada del mecatanque soviético dieselpunk cruzando el Volga (y superequipo soviético si la mesa escala)"
  - "Resolver el dilema final: reparar la máquina y volver al 2000 o alterar la historia"
randomEvents:
  title: "Tabla de Eventos Bélicos (Stalingrado)"
  intro: "Úsala siempre que los personajes se enreden discutiendo, duden demasiado o la escena pierda ritmo. Tira 1d10 o pulsa el botón para lanzar una complicación inmediata."
  items:
    - title: "Descarga de Katyusha"
      effect: "Un silbido ensordecedor anuncia una salva de cohetes soviéticos sobre el edificio. El techo se resquebraja y caen escombros (tirada de Iniciativa/Reflejos o 3d10+20 de daño contundente; el polvo reduce la visibilidad durante 2 asaltos)."
    - title: "Francotirador en los escombros"
      effect: "Un disparo de rifle Mosin-Nagant desde una ventana elevada impacta junto a uno de los PJs (o hiere a Krauss en el hombro si nadie lo cubre). El atacante se oculta en un edificio cercano."
    - title: "Sobrecarga de Die Schwelle"
      effect: "La necromáquina escupe un arco de energía violeta descontrolado: los objetos metálicos flotan 1 asalto y todos los presentes escuchan susurros de otra esfera (tirada de EQM o -15 a la siguiente acción)."
    - title: "Brecha en el muro"
      effect: "Un proyectil de T-34 abre un boquete en la pared exterior del búnker, dejando entrar el viento helado y exponiendo el interior al fuego cruzado de la plaza."
    - title: "Asalto de escuadra soviética"
      effect: "Media docena de soldados del Ejército Rojo irrumpen por los sótanos gritando consignas y lanzando granadas de humo y fragmentación para tomar el complejo."
    - title: "Pasada de Il-2 Sturmovik"
      effect: "Dos cazabombarderos soviéticos barren la calle a baja altura con fuego de ametralladora pesada, forzando a todo el que esté al descubierto a buscar cobertura de inmediato."
    - title: "Fallo del generador auxiliar"
      effect: "Las luces del complejo mueren entre chispazos. Solo quedan la luz roja de emergencia y el resplandor fantasmal del Contenedor de Alma de Die Schwelle."
    - title: "Resonancia necronáutica"
      effect: "La máquina tira momentáneamente del vínculo del Contenedor de Alma: Eisengeist sufre un espasmo eléctrico y Schwarze Walküre percibe una grieta en la Esfera que atrae algo inquietante."
    - title: "Súplica o pánico de Krauss"
      effect: "Heinrich Krauss intenta recalibrar un condensador por su cuenta sin esperar a que terminen de discutir, provocando una fuga de vapor ardiente y obligando a alguien a intervenir."
    - title: "Temblor desde el Volga"
      effect: "Un rugido metálico y pisadas rítmicas hacen vibrar el suelo: el mecatanque soviético acaba de fijar su cañón en dirección al complejo."
tags:
  - "guerras-gamadas"
  - "stalingrado"
  - "supervillanos"
  - "viaje-temporal"
  - "escuadron-blitzkrieg"
  - "one-shot"
updatedDate: 2026-12-13
---

## Sinopsis y Premisa

El **Escuadrón Blitzkrieg** escapa en el año 2000 de un robo de material genético puro que ha salido mal. Al abrir **Blinker** un portal de huida, algo va rematadamente mal: el color y la textura del vórtice no son los habituales, pero con las fuerzas de seguridad pisándoles los talones todos cruzan sin dudarlo.

Al otro lado no está su base del Pacífico, sino una instalación secreta semiderruida de la [Ahnenerbe](/lore/organizaciones/ahnenerbe/) en **Stalingrado, el 13 de diciembre de 1942**, en pleno cerco del Sexto Ejército. Su portal ha sido interceptado por **Die Schwelle («el Umbral»)**, la necromáquina del **Proyecto Schwelle** diseñada por **Heinrich Krauss** a partir del **Contenedor de Alma** creado por **Irmgard Weiss (Schwarze Walküre)** —la misma necronáutica que mantiene unida la voluntad de **Klaus Richter (Eisengeist)** a su cuerpo reconstruido—. La magia necronáutica de Valquiria Negra debía alimentar el dispositivo para sostener el paso entre esferas, pero un bombardeo soviético ha dañado la máquina a mitad del proceso, dejándola sin energía y atrapando al grupo en medio del frente oriental.

<details>
<summary>Nota del Guionista: mesas de 5–6 jugadores y conflicto interno</summary>

Si juegan **4 jugadores**, todos interpretan al **Escuadrón Blitzkrieg** (*Drache*, *Wirbelsturm*, *Blinker* y *Löwe*), mientras que **Schwarze Walküre**, **Eisengeist** y **Heinrich Krauss** actúan como PNJs.

Si se suman **5 o 6 jugadores**, entrega las fichas de **Schwarze Walküre** y **Eisengeist** como PJs con **objetivos encontrados**: los agentes de 1942 quieren usar la máquina (y a los recién llegados) para romper el cerco soviético, mientras que el Escuadrón solo quiere volver a su época (o teme borrar su propia existencia si cambia la historia). En mesa, esa fricción suele estallar de forma orgánica en un combate a tres bandas en mitad de los mecatanques y la contraofensiva soviética.

Si juegan **menos de 4 jugadores**, siguen interpretando al **Escuadrón Blitzkrieg** solo que algun miembre del escuadrón ha quedado inconsciente al llegar y tienen ademas como objetivo llevarselo consigo de vuelta..

</details>

---

## Escena 1: Salto a Stalingrado

> El aire helado corta los pulmones nada más cruzar el portal. El olor a ozono del laboratorio del año 2000 desaparece sustituido por pólvora, humo de diésel y hierro quemado. Entre arcos eléctricos moribundos y cables desgarrados, una enorme maquinaria arcano-tecnológica chisporrotea bajo el techo reventado de un búnker. Fuera retumba la artillería.

### Objetivos de la escena
- **Presentaciones y choque de épocas:** el Escuadrón comprende dónde y cuándo está mientras se encuentra cara a cara con **Heinrich Krauss**, **Schwarze Walküre** y **Eisengeist**.
- **El problema técnico:** **Die Schwelle** ha quedado severamente dañada y sin energía suficiente para sostener un portal estable de regreso; además, el dispositivo depende de la magia necronáutica de **Irmgard Weiss (Schwarze Walküre)** —basada en el **Contenedor de Alma** que sustenta a **Eisengeist**— para mantener abierto el vínculo entre esferas.
- **Tensión inicial:** las sospechas mutuas entre los visitantes del futuro y los defensores del complejo marcan las primeras decisiones antes de que la alarma anuncie la llegada soviética.

*(Espacio reservado para la ayuda visual `Hijos_del_Eje_1.webp` cuando la subas a `public/aventuras/`).*

---

## Escena 2: Fuego cruzado en las ruinas

Las posiciones alrededor del complejo colapsan bajo una ofensiva soviética coordinada. Los PJs quedan atrapados en una batalla abierta mientras intentan ganar tiempo para evaluar la máquina o escapar del perímetro.

### Oleadas y amenazas
- **Infantería y francotiradores soviéticos** avanzando entre edificios en ruinas.
- **Blindados y apoyo aéreo** machacando el patio exterior del complejo.
- **Superequipo soviético de la Segunda Guerra Mundial** *(opcional para subir la presión o forzar alianzas incómodas entre los dos bandos de PJs)*.

<details>
<summary>Nota del Guionista: ritmo del combate</summary>

Usa el combate como olla a presión para las agendas personales. Si *Schwarze Walküre* y *Eisengeist* son PJs, deja que el caos del bombardeo les dé oportunidades tanto de colaborar con Blitzkrieg como de intentar someterlos o confiscar el material genético que traen del año 2000.

</details>

*(Espacio reservado para la ayuda visual `Hijos_del_Eje_2.webp` cuando la subas a `public/aventuras/`).*

---

## Escena 3: El Volga y la decisión imposible

El hielo del Volga cruje bajo el peso de un [**mecatanque soviético dieselpunk**](/lore/criaturas/mecatanque/) que avanza directamente hacia las instalaciones de Krauss para borrar el proyecto del mapa.

### Resolución y dilema final
Para activar de nuevo **Die Schwelle** hará falta **repararla en pleno combate** y suministrarle una fuente de energía masiva (el reactor del propio mecatanque, un poder energético sobrecargado o la magia necronáutica de **Schwarze Walküre** llevada al límite junto a Krauss).

A partir de ahí, el grupo se enfrenta a la decisión definitiva:
1. **Volver al año 2000:** estabilizar el portal (con ayuda de Blinker) y cruzar antes del colapso, dejando a Krauss y Stalingrado a su destino histórico.
2. **Cambiar la historia:** usar su poder del futuro para inclinar la batalla, asumiendo el riesgo real de **paradoja temporal** (si alteran el resultado de la guerra, el futuro del que proceden —y su propia creación por Herman Meyer— podría desaparecer).

---

## Epílogo y Consecuencias en el Lore

- **1942 — Desaparición de Heinrich Krauss:** tras el colapso del complejo del **Proyecto Schwelle** en Stalingrado, Krauss desaparece sin dejar rastro. *(Ver archivo de la [Ahnenerbe](/lore/organizaciones/ahnenerbe/) y eventos de la saga en la [Cronología: Guerras Gamadas](/lore/timeline/?tag=guerras-gamadas))*.
- **1944 — Nacimiento de la Sociedad de los Susurros:** los restos documentales del proyecto alimentan las tramas ocultistas de los años finales de la guerra y el surgimiento de la Sociedad de los Susurros.
- **Destino del Escuadrón Blitzkrieg:** si logran regresar (o quedan perdidos entre esferas), enlaza directamente con su misteriosa desaparición tras el incidente de Madrid recogida en el archivo de [Escuadrón Blitzkrieg](/lore/grupos/escuadron-blitzkrieg/).

---

## Dossier del PNJ: Heinrich Krauss

<details>
<summary>Abrir biografía completa de Heinrich Krauss (Ahnenerbe)</summary>

Heinrich Krauss fue uno de los investigadores más brillantes y controvertidos vinculados a la Ahnenerbe durante los años más oscuros de la Segunda Guerra Mundial. Nacido en Baviera a finales del siglo XIX, destacó desde joven por una curiosidad insaciable hacia aquellos fenómenos que parecían situarse más allá de los límites de la ciencia convencional. Mientras sus contemporáneos estudiaban la historia, la arqueología o la física como disciplinas independientes, Krauss estaba convencido de que todas ellas formaban parte de una realidad mucho más amplia cuya verdadera naturaleza había sido olvidada por la humanidad siglos atrás.

Su carrera académica comenzó de forma prometedora gracias a sus trabajos sobre religiones antiguas, mitología comparada y civilizaciones desaparecidas, aunque pronto empezó a adquirir una reputación incómoda debido a su insistencia en tratar numerosas leyendas y tradiciones esotéricas como testimonios distorsionados de acontecimientos reales. Según sus teorías, gran parte de los relatos sobre dioses, demonios, espíritus y seres sobrenaturales no eran simples construcciones culturales nacidas de la ignorancia, sino intentos imperfectos de describir encuentros con fuerzas que escapaban a la comprensión humana.

Durante los años treinta, sus investigaciones atrajeron la atención de diversos círculos ocultistas alemanes hasta llegar finalmente a la Ahnenerbe, que le proporcionó financiación, recursos y acceso a materiales que difícilmente habrían estado disponibles para cualquier investigador convencional. A partir de ese momento participó en expediciones por Europa Oriental, Escandinavia, Asia Central y Oriente Medio, acumulando una enorme cantidad de manuscritos, artefactos y testimonios relacionados con fenómenos sobrenaturales que acabarían convirtiéndose en la base de sus trabajos posteriores.

Fue durante aquella época cuando comenzó a desarrollar la teoría que marcaría el resto de su vida. Krauss sostenía que la realidad no constituía un sistema cerrado, sino una pequeña parte de una estructura mucho más compleja formada por múltiples esferas de existencia separadas por barreras extremadamente frágiles. En su opinión, numerosos fenómenos paranormales, apariciones, desapariciones inexplicables e incluso ciertos acontecimientos históricos podían explicarse como consecuencia de contactos accidentales entre dichas esferas.

Estas ideas provocaron tanto admiración como rechazo entre sus colegas. Algunos lo consideraban un visionario adelantado a su tiempo, mientras que otros lo veían como un académico brillante que había acabado perdiéndose en especulaciones imposibles de demostrar. Sin embargo, el estallido de la guerra transformó completamente la percepción de sus investigaciones. A medida que el conflicto se recrudecía y los recursos militares tradicionales resultaban insuficientes para garantizar una victoria rápida, diversos sectores del Reich comenzaron a interesarse por cualquier posibilidad que pudiera proporcionar una ventaja estratégica, por improbable que pareciera.

Krauss encontró entonces la oportunidad que llevaba años esperando.

Convencido de que las barreras entre esferas podían atravesarse mediante una combinación adecuada de tecnología experimental y conocimientos arcanos, dedicó todos sus esfuerzos a desarrollar un proyecto capaz de demostrar sus teorías. Durante años reunió información procedente de antiguas tradiciones esotéricas, textos prohibidos, observaciones de fenómenos anómalos y experimentos realizados bajo el más estricto secreto. Su objetivo era abrir un acceso estable hacia otras realidades y obtener de ellas conocimiento, recursos o capacidades imposibles de alcanzar por medios convencionales.

Cuando la situación militar alemana comenzó a deteriorarse gravemente en el frente oriental, sus investigaciones dejaron de ser una simple curiosidad académica para convertirse en un proyecto estratégico de primer nivel. Tras el cerco soviético sobre Stalingrado y la progresiva destrucción del Sexto Ejército, determinados mandos alemanes empezaron a contemplar soluciones desesperadas para alterar el curso de una campaña que parecía perdida.

Fue en ese contexto cuando Krauss recibió autorización para llevar a cabo la fase definitiva de sus investigaciones.

En una instalación secreta situada en las proximidades de Stalingrado se construyó un complejo experimental destinado a poner a prueba sus teorías sobre la comunicación y el tránsito entre esferas. Los informes posteriores describen una gigantesca maquinaria que combinaba tecnología avanzada, ingeniería experimental y principios arcanos cuya comprensión completa se perdió junto con buena parte de la documentación del proyecto. Oficialmente, el experimento debía proporcionar al Reich una ventaja decisiva que permitiera romper el cerco soviético. Sin embargo, quienes trabajaron junto a Krauss sospechaban que el científico perseguía algo mucho más ambicioso que una simple victoria militar.

El 13 de diciembre de 1942 comenzaron las pruebas definitivas.

Lo sucedido aquel día permanece envuelto en el misterio incluso décadas después. Los escasos documentos supervivientes hablan de fenómenos energéticos imposibles, distorsiones espaciales, desapariciones repentinas y alteraciones de la realidad que desafiaban cualquier explicación racional. Algunos testimonios describen la aparición de formas y estructuras desconocidas que parecían manifestarse brevemente alrededor de la instalación. Otros mencionan extrañas anomalías temporales y efectos físicos incompatibles con las leyes conocidas de la naturaleza.

La situación se volvió aún más caótica cuando la instalación sufrió graves daños durante los combates que se desarrollaban en la zona. Las fuerzas soviéticas continuaban presionando sobre las posiciones alemanas y diversos ataques alcanzaron el complejo en pleno funcionamiento, provocando una reacción en cadena cuyos efectos jamás llegaron a comprenderse por completo.

Cuando los equipos de recuperación lograron acceder a las instalaciones, Heinrich Krauss había desaparecido junto con parte del personal asignado al proyecto.

Ni su cuerpo ni restos concluyentes fueron encontrados jamás.

La posterior destrucción del Sexto Ejército, el colapso de las posiciones alemanas en Stalingrado y el caos generalizado de la retirada hicieron que gran parte de los documentos relacionados con el experimento desaparecieran para siempre. Los supervivientes fueron dispersados, numerosos archivos se perdieron y los pocos informes recuperados acabaron ocultos entre expedientes militares clasificados y colecciones privadas de organizaciones interesadas en fenómenos sobrenaturales.

Desde entonces, la figura de Heinrich Krauss ha permanecido envuelta en una mezcla de historia, rumor y leyenda. Algunos sostienen que murió durante el desastre de Stalingrado como tantos otros científicos y soldados atrapados por la guerra. Otros creen que fue víctima de fuerzas que jamás llegó a comprender completamente. Sin embargo, entre los estudiosos de la historia oculta existe una hipótesis mucho más perturbadora según la cual el experimento no fracasó realmente, sino que logró exactamente aquello para lo que había sido concebido, permitiendo que Heinrich Krauss atravesara una puerta que ningún ser humano debería haber intentado abrir jamás.

</details>
