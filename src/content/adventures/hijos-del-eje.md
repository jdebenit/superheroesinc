---
title: "Hijos del Eje"
subtitle: "Escenario de supervillanos y viaje temporal en la batalla de Stalingrado"
saga: "Saga Guerras Gamadas"
description: "Un portal de huida fallido en el año 2000 arroja al Escuadrón Blitzkrieg al Stalingrado del 13 de diciembre de 1942, en mitad de un experimento arcano-tecnológico de Heinrich Krauss y un asalto soviético dieselpunk."
draft: false
players: "4–6 jugadores"
duration: "1 sesión (2–3 h)"
tone: "Supervillanos · Pulp bélico / Dieselpunk"
setting: "Stalingrado, 13 de diciembre de 1942"
tmtSessionUrl: "/aventuras/tmt/hijos-del-eje.json"
contentWarning: "Partida de supervillanos en clave pulp y ficción histórica ambientada en la Segunda Guerra Mundial. Conviene acordar previamente los límites y el tono de la mesa antes de jugar."
sceneTimes:
  escena-1-salto-a-stalingrado: "~25 min"
  escena-2-fuego-cruzado-en-la-plaza-barmaley: "~50 min"
  escena-3-el-volga-y-la-decision-imposible: "~60 min"
  epilogo-y-consecuencias-en-el-lore: "~15 min"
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
    badgeLabel: "Opcional (5–6 jug.)"
    agenda: "Su magia necronáutica alimenta Die Schwelle (basada en su propio Contenedor de Alma). Quiere sostener el vínculo entre esferas y proteger a Krauss; desconfía de los intrusos del futuro."
  - slug: "eisengeist"
    role: "Klaus Richter · Guardia del Proyecto Schwelle (1942)"
    optional: true
    badgeLabel: "Opcional (5–6 jug.)"
    agenda: "Unido a su cuerpo reconstruido mediante el Contenedor de Alma de Irmgard Weiss. Cumple órdenes para defender el complejo y a Valquiria Negra; chocará frontalmente con Blitzkrieg si intentan sabotear Die Schwelle o huir."
npcs:
  - name: "Heinrich Krauss"
    type: "pnj"
    role: "Investigador de la Ahnenerbe · Director del Proyecto Schwelle"
    stats: "PV 35 · EQM 75 · No combatiente"
    summary: "Ocultista bávaro obsesionado con abrir un paso estable entre esferas mediante Die Schwelle. Protege sus cuadernos antes que su vida; clave para entender y reparar la máquina."
  - name: "Mecatanque Soviético"
    type: "criatura"
    role: "Blindado caminante dieselpunk (Escena 3)"
    loreUrl: "/lore/criaturas/mecatanque/"
    stats: "PV 220 · DA Físico 150 · Cañón 1d100+75 · 2 acc."
    summary: "Blindado experimental de Vadín Antonov que cruza el Volga helado en el clímax para arrasar la instalación. Su núcleo energético de Diésel X puede servir para realimentar Die Schwelle."
  - name: "Soldado del Ejército Rojo"
    type: "pnj"
    slug: "soldado"
    role: "Infantería y francotiradores (Escena 2)"
    stats: "PV 70 · EQM 70 · 2 acc."
    summary: "Escuadras de infantería y tiradores con Mosin-Nagant que mantienen la presión constante sobre el perímetro y los sótanos del complejo."
  - name: "Blindado T-34"
    type: "criatura"
    role: "Carro de combate medio soviético (Escena 2)"
    loreUrl: "/lore/criaturas/blindado-t-34/"
    stats: "PV 140 · DA Físico 100 · Cañón 1d100+55 · 2 acc."
    summary: "Dos carros T-34 entran en la Plaza Barmaley disparando contra el búnker para abrir brecha a la infantería."
  - name: "Cazabombardero Il-2 Sturmovik"
    type: "criatura"
    role: "Apoyo aéreo rasante (Escena 2)"
    loreUrl: "/lore/criaturas/il-2-sturmovik/"
    stats: "PV 110 · DA Físico 70 · Cañones 6d10+45 · 2 acc."
    summary: "Barre la Plaza Barmaley en pasadas a baja altura con cañones de 23 mm y cohetes, forzando a buscar cobertura."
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
  - "Resolver el dilema final: reparar la máquina y volver al futuro o alterar la historia"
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
      effect: "La máquina tira momentáneamente del vínculo del Contenedor de Alma. Eisengeist sufre un espasmo eléctrico y Schwarze Walküre percibe una grieta en la Esfera que atrae algo inquietante."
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

Año **2000**. El **Escuadrón Blitzkrieg** huye a la desesperada tras un robo de unos viales con material genético mutante puro que ha salido mal. Acorralados por las fuerzas de seguridad, **Blinker** fuerza un portal de evacuación hacia su base del Pacífico. En cuanto se abre, todos notan que algo no cuadra, el vórtice vibra con un resplandor violáceo enfermizo y huele a ozono quemado y ceniza, pero sin tiempo que perder cruzan igualmente.

Al otro lado no hay ningún búnker del Pacífico, sino una instalación clandestina de la [Ahnenerbe](/lore/organizaciones/ahnenerbe/) en **Stalingrado, el 13 de diciembre de 1942**, en pleno cerco del Sexto Ejército. Su salto ha sido interceptado por **Die Schwelle («el Umbral»)**, la necromáquina del **Proyecto Schwelle** diseñada por **Heinrich Krauss** a partir del **Contenedor de Alma** creado por **Irmgard Weiss (Schwarze Walküre)** —el mismo principio necronáutico que mantiene unida la voluntad de **Klaus Richter (Eisengeist)** a su cuerpo reconstruido—.

La magia necronáutica de Valquiria Negra debía alimentar el dispositivo para sostener un puente estable entre esferas y traer fuerzas capaces de romper el cerco soviético. Sin embargo, un impacto de artillería rusa ha destrozado parte de la instalación a mitad del ritual. **Die Schwelle** ha quedado dañada y sin energía, y los recién llegados del futuro han caído justo en el ojo del huracán del frente oriental.

<details>
<summary>Nota del Guionista: mesas de 4, 5–6 o menos jugadores y conflicto interno</summary>

- **Con 4 jugadores:** todos interpretan al **Escuadrón Blitzkrieg** (*Drache*, *Wirbelsturm*, *Blinker* y *Löwe*), mientras que **Schwarze Walküre**, **Eisengeist** y **Heinrich Krauss** actúan como PNJs.
- **Con 5 o 6 jugadores:** entrega las fichas de **Schwarze Walküre** y **Eisengeist** como PJs con **objetivos encontrados**. Los agentes de 1942 quieren aprovechar la máquina y a estos metahumanos del futuro para romper el cerco de Stalingrado, mientras que Blitzkrieg solo busca sobrevivir y regresar al año 2000 (sabiendo que alterar la guerra podría borrar su propia existencia). En mesa, esa fricción suele estallar de forma orgánica en un combate a tres bandas en mitad del mecatanque y la contraofensiva soviética.
- **Con menos de 4 jugadores:** siguen interpretando al **Escuadrón Blitzkrieg**, pero algún miembro del escuadrón ha quedado inconsciente al cruzar el portal y tienen además como objetivo sacarlo vivo de vuelta.

</details>

### Briefing para jugadores (leer antes de empezar)

> *Año 2000. Sois el **Escuadrón Blitzkrieg**, un comando de metahumanos sin escrúpulos forjado en los laboratorios clandestinos del doctor Herman Meyer. Acabáis de asaltar una instalación de alta seguridad para robar un maletín blindado con viales de material genético mutante puro, pero la operación se ha torcido: las alarmas han saltado antes de tiempo y un equipo de respuesta os pisa los talones por los pasillos.*
>
> *Acorralados en la sala de carga, **Drache** da la orden de evacuación y **Blinker** rasga un portal hacia vuestra base secreta del Pacífico. Algo no cuadra desde el primer segundo: el vórtice brilla con un resplandor violáceo enfermizo y crepita como una tormenta eléctrica. No hay tiempo para dudar. Con las balas rebotando en las paredes, cruzáis todos a la carrera…*

---

## Escena 1: Salto a Stalingrado

> *El último disparo de los guardias del laboratorio se apaga de golpe cuando cruzáis el vórtice. El zumbido limpio de los portales de Blinker se transforma en un aullido metálico que os sacude los dientes. Al caer de rodillas al otro lado, el aire helado os corta los pulmones. El olor aséptico del año 2000 ha desaparecido, sustituido por cordita, diésel quemado y nieve mezclada con ceniza.*
>
> *Estáis en la nave semiderruida de un antiguo almacén industrial convertido en búnker. En el centro chisporrotea una mole imposible de acero remachado, bobinas de cobre y placas grabadas con glifos necronáuticos **Die Schwelle**. Medio techo ha volado por los aires y deja ver un cielo plomizo cruzado por columnas de humo negro. Entre los cables rotos, un hombre de bata manchada de hollín os mira con los ojos desorbitados mientras dos figuras, una mujer envuelta en un aura sombría y un coloso de metal y vendajes, se interponen entre vosotros y la máquina. A lo lejos, el suelo tiembla bajo el retumbar continuo de la artillería.*

### El escenario: la instalación del Proyecto Schwelle

- **El núcleo de Die Schwelle:** un anillo de casi cuatro metros de diámetro conectado a un **Contenedor de Alma** fracturado que desprende humo violáceo. Los condensadores zumban de forma errática y las agujas de los manómetros oscilan en zona roja.
- **La mesa de operaciones:** a un lado del búnker, iluminada por una lámpara de campaña parpadeante, hay expedientes de la Ahnenerbe, notas manuscritas de Krauss y un **mapa táctico del frente oriental** clavado con chinchetas. Si algún PJ se acerca, comprenderá de un vistazo la gravedad de la situación. No solo están en 1942, sino atrapados dentro de la bolsa de Stalingrado, completamente rodeados por el Ejército Rojo.

![Mapa táctico clasificado del cerco de Stalingrado, diciembre de 1942](/aventuras/hijos-del-eje-1.webp)
*Ayuda visual para la mesa: mapa estratégico del frente extendido en la mesa de operaciones de Heinrich Krauss (diciembre de 1942).*

![Plano táctico del búnker de Die Schwelle («El Umbral»), Stalingrado 1942](/aventuras/hijos-del-eje-mapa-umbral.webp)
*Plano táctico de la instalación subterránea de la Ahnenerbe: Die Schwelle, el Contenedor de Alma, las bobinas dañadas, la mesa de operaciones, el generador auxiliar y el boquete norte hacia la Plaza Barmaley.*

### Encuentro, diagnóstico y tensión inicial

1. **Choque de épocas:** **Heinrich Krauss** cree al principio que el experimento ha tenido éxito y que ha invocado «campeones de otra esfera». En cuanto escucha referencias al año 2000 o ve el equipamiento moderno del Escuadrón (y el maletín con material genético), su asombro se mezcla con una ambición peligrosa. **Schwarze Walküre** desconfía desde el primer segundo y **Eisengeist** no baja la guardia ni un milímetro.
2. **Estado crítico de la máquina:** deja que los PJs examinen **Die Schwelle** o interroguen a Krauss antes de que suene la alarma exterior:
   - **Mecánica / Ciencia: Ingeniería:** dos bobinas de contención han quedado destrozadas por la metralla soviética; hay que sustituirlas o puentearlas manualmente. Además, el generador diésel del complejo está muerto. Hace falta una **fuente de energía masiva** para reactivar el anillo.
   - **Ciencia: Ocultismo / Magia:** el portal de **Blinker** no se cerró del todo, sino que quedó «enganchado» al **Contenedor de Alma** de la máquina. Hay que replicar el efecto a la inversa para abrir un portal al año 2000.
   - **Ciencia: Historia / Conocimientos generales:** el 13 de diciembre de 1942 el cerco de Stalingrado ya es irreversible y la contraofensiva alemana desde el sur (*Operación Tormenta de Invierno*) acabará fracasando. El Sexto Ejército está condenado.
3. **Presión inmediata:** si los personajes se enzarzan en reproches, discusiones ideológicas o amenazas entre facciones, lanza un resultado de la **Tabla de Eventos Bélicos (1d10)** para recordarles que están en medio de un frente de guerra activo. Cuando la tensión alcance su punto justo, un vigía alemán grita por la radio de campaña antes de que la línea se corte entre explosiones, **los soviéticos acaban de romper el perímetro y avanzan hacia la plaza exterior**.

---

## Escena 2: Fuego cruzado en la Plaza Barmaley

> *Un obús impacta contra el muro norte del búnker y hace saltar los sacos terreros por los aires. A través de la brecha se abre una plaza arrasada bajo una nevisca gris. En el centro, intacta de forma casi obscena entre los cráteres y los escombros, se alza una fuente de hormigón, seis niños cogidos de la mano bailan en corro alrededor de un cocodrilo mientras detrás de ellos arden los edificios neoclásicos de Stalingrado.*
>
> *Entre las ventanas reventadas asoman destellos de fusiles. Al fondo de la avenida se oye el chirrido inconfundible de las cadenas de los T-34 acercándose entre el humo, y sobre las nubes bajas resuena el rugido de motores de aviación.*

![Fotografía de archivo de la Plaza Barmaley en Stalingrado, 13 de diciembre de 1942](/aventuras/hijos-del-eje-2.webp)
*Ayuda visual para la mesa: la Plaza Barmaley en llamas frente al complejo clandestino de la Ahnenerbe.*

![Mapa táctico del campo de batalla: Plaza Barmaley, ribera del Volga y despliegue del Mecatanque Soviético](/aventuras/hijos-del-eje-mapa-batalla.webp)
*Mapa táctico del campo de batalla (Escenas 2 y 3): posiciones del búnker Die Schwelle, la Fuente Barmaley, los nidos de francotiradores, la infantería soviética, los carros T-34, la pasada de Il-2 Sturmovik y el avance posterior del Mecatanque desde el Volga helado.*

### Rasgos tácticos de la plaza

- **La Fuente Barmaley (centro de la plaza):** ofrece **cobertura pesada** frente a fuego de infantería y metralla, pero queda expuesta desde las plantas superiores de los edificios circundantes.
- **Edificios neoclásicos en llamas (norte y oeste):** sus ventanas vacías sirven de nidos de francotiradores y observadores de artillería. El humo denso y la nieve aplican un **-15 a Percepción y ataques a distancia** a más de 30 metros.
- **Boquete del búnker (sur):** punto de cuello de botella que comunica la plaza con la sala de **Die Schwelle**. Si los soviéticos lo toman o colocan cargas de demolición dentro, la máquina quedará destruida para siempre.

### Escalonamiento de las oleadas

1. **Primera oleada — Infantería y francotiradores:** dos escuadras de [soldados del Ejército Rojo](/personajes/soldado/) avanzan cubriéndose entre escombros mientras tiradores con Mosin-Nagant fijan a cualquiera que salga al descubierto. Es el momento ideal para que los PJs desplieguen sus poderes frente a soldados convencionales… y descubran que el volumen de fuego y los flanqueos siguen siendo peligrosos.
2. **Segunda oleada — Blindados T-34 y pasada aérea:** dos [Blindados T-34](/lore/criaturas/blindado-t-34/) entran en la plaza disparando contra el búnker para abrir camino, seguidos de una pasada rasante de cazabombarderos [**Il-2 Sturmovik**](/lore/criaturas/il-2-sturmovik/) que barren la plaza con cañones automáticos y ametralladoras pesadas.
3. **Tercera oleada *(opcional)* — Superequipo Soviético de 1942:** si la mesa tiene **6 jugadores**, si están barriendo demasiado rápido a las fuerzas convencionales o si Blitzkrieg y los agentes del Reich han empezado a pelear entre sí, haz irrumpir a un **comando metahumano soviético** enviado para capturar el experimento de la Ahnenerbe. Su entrada obliga a improvisar alianzas incómodas bajo fuego cruzado.

<details>
<summary>Nota del Guionista: ritmo del combate y agendas ocultas</summary>

Usa la batalla en la Plaza Barmaley como una olla a presión para las agendas personales. Mientras **Krauss** grita desde el interior que necesita tiempo (y piezas o energía) para estabilizar **Die Schwelle**, ofrece oportunidades tentadoras a cada PJ:
- **Wirbelsturm** puede intentar deshacerse de un compañero molesto o hacerse con el maletín genético en mitad del humo.
- **Schwarze Walküre** y **Eisengeist** pueden exigir a Blitzkrieg que defiendan la posición a cambio de activar el Contenedor de Alma, o intentar someterlos si descubren que solo planean huir.
- Recuerda usar la **Tabla de Eventos Bélicos** al final de cualquier asalto en el que el combate se vuelva estático.

</details>

---

## Escena 3: El Volga y la decisión imposible

> *El estruendo de los fusiles queda ahogado de pronto por un sonido que no pertenece a ningún tanque convencional: el crujido violento de metros de hielo rompiéndose sobre el Volga, seguido de un ritmo pesado y mecánico —**¡CLANG!… ¡CLANG!… ¡CLANG!**— que hace saltar el polvo de los escombros.*
>
> *Desde la ribera cubierta de humo emerge una silueta colosal de acero remachado, chimeneas escupiendo vapor negro y una estrella roja pintada a brocha sobre el blindaje frontal. Un [**mecatanque soviético**](/lore/criaturas/mecatanque/) se abre paso aplastando un camión volcado, gira su torreta hacia la Fuente Barmaley y carga su cañón principal directamente sobre el búnker de Krauss.*

![Anexo fotográfico del Mecatanque Soviético cruzando el Volga helado, 13 de diciembre de 1942](/aventuras/hijos-del-eje-3.webp)
*Ayuda visual para la mesa: el Mecatanque Soviético avanzando sobre el hielo del Volga hacia las posiciones de la Ahnenerbe (consulta su despliegue y arco de fuego en el mapa táctico de la Escena 2).*

### El clímax: reparar Die Schwelle bajo fuego

El **Mecatanque** no es solo el jefe final de la partida: **es también la solución al problema energético**. En sus entrañas arde un **núcleo energético de Diésel X**, un reactor alimentado por el combustible experimental desarrollado en secreto por el ingeniero soviético **Vadín Antonov**, cuya potencia y rendimiento superan con creces a cualquier motor convencional. Krauss o cualquier PJ con conocimientos técnicos percibe de inmediato que ese núcleo de Diésel X desprende la carga exacta necesaria para reactivar **Die Schwelle** (alternativamente, un PJ con poder de emisión de energía puede sobrecargar la máquina a costa de quedar exhausto, o **Schwarze Walküre** puede drenar hasta el límite el **Contenedor de Alma**, pudiendo provocar su explosión).

Para abrir el portal antes de que el complejo se derrumbe, el grupo debe completar **tres hitos** en mitad del combate:
1. **Reparación física:** puentear las bobinas dañadas de **Die Schwelle** (tirada de Ciencia / Mecánica o asistencia directa a Krauss durante 2 asaltos sin que reciba daño).
2. **Aporte de energía:** extraer el **núcleo energético de Diésel X** del **Mecatanque** abatido y acoplarlo a los conductos de **Die Schwelle**, requiere una tirada de Mecánica o Fuerza controlada para desenganchar el reactor sin provocar una fuga térmica explosiva, (o canalizar una fuente equivalente de energía/necronáutica).
3. **Sintonización del salto:** coordinar el poder de **Blinker** con los cálculos de **Krauss** y la magia necronáutica de **Schwarze Walküre** para fijar el destino temporal (año 2000).

### La decisión definitiva

Con el vórtice abriéndose entre relámpagos violetas, los escombros cayendo del techo y la plaza ardiendo tras la Fuente Barmaley, los PJs tienen segundos para elegir:

1. **Regresar al futuro:** estabilizar el portal y cruzar antes del colapso, dejando a Stalingrado —y a los agentes del Reich— a su destino histórico. Si *Schwarze Walküre* o *Eisengeist* intentan impedirlo (o cruzar con ellos), el último intercambio de golpes se resuelve al borde mismo del umbral.
2. **Cambiar la historia:** usar su ventaja tecnológica y sus poderes del futuro para destruir el asalto soviético y entregar el material genético del año 2000 al Proyecto Schwelle. Advierte a los jugadores (y deja que Krauss o Blinker sientan el primer aviso de **paradoja temporal**: recuerdos que parpadean, heridas que desaparecen por un instante) de que si alteran el curso de la guerra, el futuro del que proceden —y su propia creación por Herman Meyer— podría dejar de existir.
3. **El salto al vacío *(giro canónico)*:** si la máquina se sobrecarga sin coordenadas estables, el pulso de energía engulle la sala central. Los supervivientes que no logren salir a tiempo quedan atrapados entre esferas… o viajando entre diferentes periodos temporales, exactamente como recogen los expedientes desclasificados sobre la desaparición de **Heinrich Krauss**.

---

## Epílogo y Consecuencias en el Lore

- **1942 — Desaparición de Heinrich Krauss:** tras el colapso del complejo del **Proyecto Schwelle** en Stalingrado, Krauss desaparece sin dejar rastro. Nadie encuentra su cuerpo, y la destrucción del Sexto Ejército sepulta la mayoría de los informes. *(Ver archivo de la [Ahnenerbe](/lore/organizaciones/ahnenerbe/) y los hitos de la saga en la [Cronología: Guerras Gamadas](/lore/timeline/?tag=guerras-gamadas))*.
- **1944 — Nacimiento de la Sociedad de los Susurros:** los fragmentos de documentación recuperados entre las ruinas del proyecto alimentan las tramas ocultistas de los años finales de la guerra y el surgimiento de la Sociedad de los Susurros.
- **Legado del Diésel X:** los diseños de Vadín Antonov tras el [Mecatanque](/lore/criaturas/mecatanque/) y su núcleo energético permanecieron bajo secreto de Estado tras la guerra, pero décadas después reaparecerían en manos de su nieto, Mikhail Antonov ([Master Machine](/personajes/master-machine/)).
- **Destino del Escuadrón Blitzkrieg:** si logran regresar al futuro —o si el salto deja secuelas en Blinker y en el escuadrón—, la historia enlaza directamente con su rastro en los archivos modernos de [Escuadrón Blitzkrieg](/lore/grupos/escuadron-blitzkrieg/).

---

## Dossier del PNJ: Heinrich Krauss

- **Perfil rápido en mesa:** `PV 35 · EQM 75 · No combatiente` *(Ciencia: Ocultismo 85 %, Ciencia: Ingeniería 75 %, Historia 80 %)*.
- **Cómo interpretarlo:** brillante, nervioso y mesiánico. Habla rápido, se quita y se limpia las gafas llenas de hollín y protege sus cuadernos de notas antes que su propia vida. Ante los bombardeos no huye: se aferra a los paneles de **Die Schwelle**.
- **Qué sabe y qué oculta:** sabe exactamente cómo reparar y recalibrar el Umbral, pero oculta que el objetivo real de su experimento nunca fue solo romper el cerco de Stalingrado, sino demostrar que puede cruzar hacia otra esfera. Si descubre los viales de material genético del año 2000, intentará convencer a los PJs (o manipularlos) para quedárselos.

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
