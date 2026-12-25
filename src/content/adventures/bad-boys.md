---
title: "Bad Boys"
subtitle: "El estreno del nuevo Grupo Operativo Metahumano provincial"
saga: "Crónicas de los GOM"
description: "El Inspector Toro recluta a un grupo de metahumanos con cuentas pendientes con la justicia para fundar un nuevo GOM provincial. Sus tres primeros expedientes (restos tecnológicos de origen desconocido en un polígono, un supuesto león atacando a Los Reyes de la Corona y un vagabundo que dice ser el Gran Zortak) esconden una amenaza mucho más peligrosa de lo que parece."
draft: false
players: "De 3 a 5 jugadores (PJs propios o genéricos · 70 a 80 PC)"
duration: "1 sesión (de 2,5 a 3 h)"
tone: "Superhéroes callejeros · Policiaco / Investigación y acción"
setting: "Provincia a elegir por la mesa (o Madrid) · Actualidad"
tmtSessionUrl: "/aventuras/tmt/bad-boys.json"
sceneTimes:
  escena-1-comisaria-y-bar-pepe: "~30 min"
  escena-2-la-investigacion-en-la-calle: "~60 min"
  escena-3-asalto-al-escondite-de-blitzkrieg: "~60 min"
  epilogo-y-consecuencias: "~15 min"
pregeneratedPjs:
  - slug: "heroe-tanque"
    role: "Semidiós · Primera línea y fuerza bruta"
    badgeLabel: "Plantilla base"
    agenda: "Una aseguradora le reclama dos vehículos y una farola destrozados durante una pelea callejera; busca saldar la cuenta sin renunciar a proteger a la gente."
  - slug: "heroe-velocista"
    role: "Alterado · Movilidad extrema y bajos fondos"
    badgeLabel: "Plantilla base"
    agenda: "El Inspector Toro le pilló con las manos en la masa durante un trabajo turbio usando su supervelocidad para robar y solo este contrato le libra del calabozo. Conoce los bajos fondos mejor que nadie, pero intenta resolver el caso sin quemar sus contactos callejeros ni caer en la tentación de llevarse algún recuerdo."
  - slug: "heroe-telequinetico"
    role: "Mutante · Control telequinético y medicina"
    badgeLabel: "Plantilla base"
    agenda: "Usó sus poderes en público para evitar un accidente y provocó destrozos municipales; quiere limpiar su expediente antes de perder su residencia médica."
  - slug: "heroe-tecnologico"
    role: "Tecnológico · Inventor, informática e ingeniería"
    badgeLabel: "Plantilla base"
    agenda: "Una prueba no autorizada de un prototipo le dejó una multa administrativa importante; le intriga descifrar la tecnología imposible del polígono."
  - slug: "heroe-mistico"
    role: "Arcano · Magia, protección y ocultismo"
    badgeLabel: "Plantilla base"
    agenda: "Interrumpió un operativo policial tras detectar un rastro sobrenatural en la ciudad; sus sentidos arcanos perciben que algo muy antiguo ha cruzado un umbral."
npcs:
  - name: "Inspector Toro (Juan Castro)"
    type: "pnj"
    slug: "inspector-toro"
    role: "Enlace policial y supervisor del nuevo GOM"
    stats: "PV 170 · EQM 67 · DA Físico 75 (+20) · 2 acc."
    summary: "Primer metahumano integrado públicamente en la Policía Nacional y artífice del éxito del GOM 28 («Los Irregulares»). Jefe, niñera y escudo antiburocracia del equipo."
  - name: "El Gran Zortak"
    type: "pnj"
    role: "Vagabundo autoproclamado Defensor de la Tierra (Escena 2)"
    stats: "PV 30 · EQM 40 · No combatiente"
    summary: "Excéntrico habitante de los bajos del puente más emblemático de la ciudad. Falsa pista cómica cuyo testimonio permite triangular la ruta de fuga del Escuadrón Blitzkrieg."
  - name: "Líder de Los Reyes de la Corona"
    type: "pnj"
    slug: "lider-reyes-de-la-corona"
    role: "Cabecilla de la banda latina en el barrio marginal (Escena 2)"
    stats: "PV 55 · EQM 80 · Mod. Fuerza 1d8 · 2 acc."
    summary: "Controla el territorio del barrio marginal. No ha presentado denuncia tras el ataque de Löwe, pero culpa directamente a los Road Reapers y conoce hacia dónde huyeron los intrusos."
  - name: "Matón de Los Reyes de la Corona"
    type: "pnj"
    slug: "maton-reyes-de-la-corona"
    role: "Pandilleros testigos y vigías del barrio (Escena 2)"
    stats: "PV 38 · EQM 60 · 1 acc."
    summary: "Pandilleros armados con navajas, machetes y bates. Varios de sus compañeros acabaron en urgencias por heridas de garras y mordeduras."
  - name: "Jefe Motero Road Reapers"
    type: "pnj"
    slug: "jefe-motero-road-reapers"
    role: "Cabecilla del capítulo local de los Road Reapers (Escena 2)"
    stats: "PV 60 · EQM 80 · Mod. Fuerza 1d8 · 1 acc."
    summary: "Líder violento del capítulo local. Niega haber atacado a Los Reyes de la Corona, pero sabe que cuatro intrusos con poderes echaron a uno de sus vigías de la zona de almacenes."
  - name: "Motero Road Reapers"
    type: "pnj"
    slug: "motero-road-reapers"
    role: "Miembros de la banda rival acusada (Escena 2)"
    stats: "PV 35 · EQM 60 · 2 acc."
    summary: "Moteros armados con cadenas, palos y armas cortas. Reaccionan con agresividad si los PJs irrumpen en su taller o garito acusándoles sin pruebas."
  - name: "Agente de Policía"
    type: "pnj"
    slug: "agente-de-policia"
    role: "Patrulleros y compañeros del Bar Pepe"
    stats: "PV 65 · EQM 70 · DA 0 (20 chaleco) · 2 acc."
    summary: "Policías de la comisaría provincial. Mezclan recelo sindical hacia los metahumanos con respeto hacia el Inspector Toro."
  - name: "Drache (Enrique Álvarez)"
    type: "amenaza"
    slug: "drache"
    role: "Líder del Escuadrón Blitzkrieg (Escena 3)"
    stats: "PV 70 · EQM 65 · Mod. Fuerza 1d100+50 · 2 acc."
    summary: "Brutal y autoritario. Recién llegado desde 1942, intenta mantener unido al escuadrón por la fuerza mientras preparan su huida."
  - name: "Löwe (Ignacio Costa)"
    type: "amenaza"
    slug: "lowe"
    role: "La «bestia león» del Escuadrón Blitzkrieg (Escena 3)"
    stats: "PV 110 · EQM 35 · DA Físico 60 · 4 acc."
    summary: "Transformado bajo el estrés del salto temporal y el choque con la banda, es una fuerza salvaje de garras y colmillos que odia perder el control."
  - name: "Wirbelsturm (Adolfo Meyer)"
    type: "amenaza"
    slug: "wirbelsturm"
    role: "Control climático del Escuadrón Blitzkrieg (Escena 3)"
    stats: "PV 63 · EQM 69 · 2 acc."
    summary: "Frío, cruel y calculador. Desprecia a sus compañeros y desata ráfagas gélidas y granizo en el escondite; no dudará en abandonarlos si la cosa se tuerce."
  - name: "Blinker (Angélica Montes)"
    type: "amenaza"
    slug: "blinker"
    role: "Teleportadora del Escuadrón Blitzkrieg (Escena 3)"
    stats: "PV 37 · EQM 80 · 3 acc."
    summary: "Agotada y desorientada tras el colapso del portal de Die Schwelle. No es una asesina vocacional y siente terror hacia Wirbelsturm."
checklist:
  - "Reunión en comisaría con el Inspector Toro para exponer las cuentas pendientes de cada PJ y firmar el contrato del nuevo GOM"
  - "Escena de presentación en el Bar Pepe y reparto de los expedientes subrayados"
  - "Pista 1 en el polígono para descubrir que la chatarra pertenece a una máquina alemana de la SGM (Die Schwelle) llegada por portal"
  - "Pista 2 en el barrio marginal, el hospital y los Road Reapers para desmontar la acusación e identificar a Löwe y al Escuadrón"
  - "Pista 3 bajo el puente para lidiar con El Gran Zortak y obtener la dirección de fuga hacia el escondite"
  - "Asalto a la nave abandonada contra el Escuadrón Blitzkrieg y posible entrada de refuerzo del Inspector Toro"
  - "Epílogo con recuento de daños, bautismo oficial del GOM provincial, elección de su apodo oficioso y ganchos de campaña"
randomEvents:
  title: "Tabla de Complicaciones Urbanas y Policiales"
  intro: "Úsala si la investigación se atasca, si los PJs llaman demasiado la atención en público o para inyectar presión en el asalto final. Tira 1d10 o pulsa el botón."
  items:
    - title: "Móviles grabando en vertical"
      effect: "Un par de vecinos o chavales reconocen a uno de los PJs por un incidente anterior y empiezan a emitir en directo. En 10 minutos habrá curiosos y prensa local buscando titulares contra el nuevo GOM."
    - title: "Patrulla del sindicato"
      effect: "Dos agentes de la Policía Nacional llegan al lugar por un aviso vecinal. No se fían de los «contratistas con mallas» y exigen identificación y explicaciones antes de dejarles trabajar."
    - title: "Llamada del Inspector Toro"
      effect: "Suena el móvil corporativo. Toro gruñe desde comisaría porque el Subinspector Morales se ha chivado a un concejal de su rastro y les da 15 minutos para entregar resultados reales o retirarles la cobertura."
    - title: "Onda residual de Die Schwelle"
      effect: "Un chispazo violáceo salta desde los restos metálicos o desde una pieza cercana. Los móviles pierden cobertura 2 asaltos y los relojes digitales retroceden unos segundos."
    - title: "Ráfaga gélida anómala"
      effect: "La temperatura cae diez grados de golpe en la manzana y empieza a caer aguanieve sucia porque Wirbelsturm está perdiendo la paciencia en algún punto cercano."
    - title: "Patrulla de los Road Reapers"
      effect: "El rugido de tres motos de gran cilindrada rompe la calle. Un grupo de Road Reapers pasa vigilando el perímetro del barrio, tensos por el rumor de que alguien está usando su nombre para atacar a Los Reyes de la Corona."
    - title: "Intervención de El Gran Zortak"
      effect: "En el momento más inoportuno aparece el vagabundo con su capa de manta térmica blandiendo un palo de escoba para «asumir el mando jurisdiccional» de la escena."
    - title: "Alarma vecinal por rugidos"
      effect: "Un rugido grave y antinatural resuena desde el sector industrial más próximo, haciendo saltar las alarmas de varios coches aparcados y asustando a los perros del barrio."
    - title: "Fallo de cobertura legal"
      effect: "Un comerciante, guarda jurado o vecino airado se planta delante de los PJs amenazando con llamar a su abogado si rompen una sola baldosa más."
    - title: "Disputa interna en Blitzkrieg"
      effect: "Si están cerca de la nave o en pleno combate, un estallido de hielo de Wirbelsturm choca contra un muro mientras Drache le grita en español con acento porteño, revelando su posición exacta."
tags:
  - "gom"
  - "los-irregulares"
  - "inspector-toro"
  - "escuadron-blitzkrieg"
  - "road-reapers"
  - "investigacion"
  - "one-shot"
updatedDate: 2026-12-25
---

## Sinopsis y Premisa

Tras el éxito operativo, aunque ruidoso, del **GOM 28 («[Los Irregulares](/lore/grupos/los-irregulares/)»)** en Madrid, el Ministerio del Interior decide replicar el modelo en otra provincia española donde los incidentes metahumanos llevan meses repuntando en las estadísticas. El elegido para poner en marcha la nueva unidad es el [**Inspector Juan Castro («Toro»)**](/personajes/inspector-toro/), el primer metahumano integrado públicamente en la Policía Nacional.

Su método sigue siendo el mismo. Reúne a un puñado de metahumanos con habilidades útiles y **cuentas pendientes con la ciudad** (faltas por desorden público, reclamaciones de aseguradoras, destrozos municipales por intervenciones heroicas sin licencia o la interrupción de un operativo policial) y les ofrece un trato que difícilmente pueden rechazar. Trabajarán como contratistas independientes bajo su amparo policial para saldar su deuda y esquivar la apisonadora burocrática.

Lo que nadie en comisaría sabe todavía es que su primer día de trabajo enlaza directamente con un expediente imposible. Hace dos noches, el colapso de la necromáquina **Die Schwelle** en 1942 *(ver [Hijos del Eje](/recursos/aventuras/hijos-del-eje/))* escupió de vuelta al presente al desaparecido [**Escuadrón Blitzkrieg**](/lore/grupos/escuadron-blitzkrieg/). El portal reventó en un polígono industrial a las afueras, esparciendo chatarra de la Segunda Guerra Mundial sin cráter de impacto. Desorientados, heridos y con **Blinker** agotada tras el salto, los cuatro villanos huyeron hacia un barrio marginal donde **Löwe** perdió el control frente a la banda latina [**Los Reyes de la Corona**](/lore/organizaciones/los-reyes-de-la-corona/). Ahora se ocultan en una nave abandonada, al borde de despedazarse entre sí, mientras los PJs siguen las tres pistas que Toro les ha subrayado en el dosier.

<details>
<summary>Nota del Guionista: provincia, PJs y cuentas pendientes</summary>

- **PJs propios, genéricos o personalizados (70 a 80 PC):** esta aventura está pensada para **3 a 5 personajes** con un nivel de creación recomendado de **entre 70 y 80 PC**. Los jugadores pueden crear sus propios metahumanos desde cero en el [Generador de Fichas](/recursos/generador-fichas/), o bien partir de alguno de los **héroes genéricos de la web** (en el archivo de [Personajes](/personajes/)) y llevar su ficha al Generador para personalizarla a su gusto. Así la partida funciona igual de bien con PJs propios, personalizados o listos para jugar.
- **Provincia y número de GOM:** si jugáis todos cerca, lo ideal es ambientarla en **vuestra propia provincia y ciudad** (o Madrid, como segunda escuadra del GOM 28) y nombrar la unidad con los **dos primeros dígitos de vuestro código postal** (por ejemplo, *GOM 08* en Barcelona, *GOM 41* en Sevilla, *GOM 46* en Valencia o *GOM 48* en Vizcaya). Aprovecha el conocimiento real que tienen los jugadores de su entorno para disparar la inmersión: coloca la comisaría en una que conozcan, cambia el *Bar Pepe* por el bar donde soléis quedar los fines de semana o uno mítico del barrio, y sitúa el polígono industrial, el puente de Zortak y las naves abandonadas en puntos reales que les resulten familiares.
- **Cuentas pendientes (5 minutos antes de empezar):** pide a cada jugador que elija o invente el marrón legal por el que Toro le tiene cogido:
  - *Desorden público:* pelea callejera con poderes en plena hora punta.
  - *Reclamación de seguro:* un coche, escaparate o fachada que acabó siniestro total tras «ayudar».
  - *Deuda con el ayuntamiento:* mobiliario urbano, farolas o asfalto levantado que le reclaman por vía administrativa.
  - *Interrupción policial:* meterse en mitad de una redada de incógnito y arruinar meses de vigilancia.
- **Conexión con *Hijos del Eje*:** si tus jugadores jugaron antes [Hijos del Eje](/recursos/aventuras/hijos-del-eje/), disfrutarán muchísimo reconociendo los restos de **Die Schwelle** y al Escuadrón Blitzkrieg desde el otro lado de la ley. Si no la han jugado, la aventura funciona igual de bien de forma completamente independiente.

</details>

### Briefing para jugadores (leer antes de empezar)

> *No sois delincuentes de carrera, o al menos no todos, pero el Ayuntamiento, las aseguradoras y un par de jueces opinan que vuestros poderes salen demasiado caros al contribuyente. Multas acumuladas, partes por desorden público, reclamaciones por daños en vía pública o aquella operación policial que arruinasteis «sin querer» os han traído hoy a la misma sala de reuniones sin ventanas de la comisaría provincial.*
>
> *Al otro lado de la mesa metálica, con una carpeta gruesa entre unas manos descomunales y un par de pitones que rozan el tubo fluorescente del techo, os observa el único policía de España al que nadie le discute una orden. El **Inspector Toro**.*

---

## Escena 1. Comisaría y Bar Pepe

> *La puerta se cierra de golpe y la sala entera parece encogerse cuando entra el Inspector Juan Castro. Es un minotauro de casi dos metros treinta, con una espalda descomunal que apenas cabe por el marco, la piel oscura cubierta de vello corto y un par de pitones gruesos y afilados que casi rozan el tubo fluorescente del techo. La mesa metálica cruje en cuanto apoya los antebrazos. Lleva la placa colgando del cuello sobre una camisa arremangada a punto de reventar por los bíceps y una taza de café con el escudo del cuerpo que parece de juguete entre sus dedos. Solo con quedarse quieto y miraros por encima de los expedientes, impone más respeto que media comisaría armada.*
>
> *«Voy a ser breve, que tengo un montón de papeleo con vuestros nombres encima», gruñe con voz grave señalando un montón de expedientes. «En Madrid ya demostré que un grupo de metahumanos con problemas legales puede sacar las castañas del fuego a la policía si se les marca un rumbo. Se llaman el GOM 28, Los Irregulares, y hoy nadie se atreve a cerrarlos. Aquí las cifras de incidentes metahumanos están subiendo y han aprobado montar otro GOM. Enhorabuena, sois los voluntarios.»*

### El trato del Inspector Toro

Toro les explica brevemente su trayectoria, cómo peleó durante años contra leyes obsoletas y el recelo sindical hasta convertirse en el primer metahumano de la Policía Nacional, y las condiciones del **contrato como contratistas independientes**.

1. **Cobertura legal.** Mientras trabajen bajo su supervisión y cumplan con las directrices del cuerpo, sus multas, reclamaciones de seguros y procesos administrativos quedan congelados y se irán saldando con servicio operativo.
2. **Sin excusas.** Si rechazan firmar, saldrán por esa puerta directamente hacia la maquinaria judicial y burocrática que les pisa los talones. Si firman, **empiezan oficialmente mañana**, aunque los expedientes que les entrega ya queman hoy.
3. **Material de trabajo.** Les entrega una **maraña de hojas** con informes policiales abiertos en la provincia para que vayan estudiando cómo trabaja la comisaría, además de unos **vales de consumición para el Bar Pepe**, el garito de la esquina donde los agentes bajan a relajarse al salir de turno, para que se conozcan entre ellos antes de tener que cubrirse las espaldas.

### Escena de equipo en el Bar Pepe

El **Bar Pepe** huele a café recalentado, tortilla recién hecha y chapa de cerveza. En la barra hay varios [agentes de policía](/personajes/agente-de-policia/) comentando el turno mientras suena la radio deportiva o alguna copla clásica que le gusta a Toro. Cuando entran los PJs con los vales, las conversaciones bajan un tono. El **Subinspector Carlos Morales**, delegado sindical veterano con veinte años de patrulla y cero paciencia para los «experimentos de Madrid», les mide de arriba abajo desde la barra murmurando *«otros fenómenos que nos mete el Toro»* antes de soltarles una advertencia seca sobre no estorbar a los policías de verdad. Pepe, el dueño, corta la tensión plantándoles unas cañas y unas tapas sin hacer preguntas en cuanto ve los tickets firmados por Juan.

Aprovecha esta escena para que los personajes hagan dos cosas.
- Presentarse entre sí, comentar qué marrón legal les ha traído aquí y medir sus personalidades.
- Extender los papeles sobre una mesa de formica y revisar el dosier. Entre varios seguimientos rutinarios (robos con fuerza, peleas de discoteca, vandalismo menor), hay **tres informes subrayados a rotulador fluorescente** por el propio Toro. Es evidente que quiere que empiecen por ahí.

<details>
<summary>Ayuda de mesa con los tres expedientes subrayados por el Inspector Toro</summary>

1. **Expediente A. Restos tecnológicos en el polígono industrial (afueras).**
   *«Hace dos noches, los vecinos de las naves del polígono escucharon un estruendo violento. Al amanecer aparecieron kilos y kilos de restos metálicos y tecnología de origen desconocido desperdigados en un radio de 20 metros, sin cráter ni rastro de impacto aéreo. Policía Científica se ha llevado muestras para analizar. Las hipótesis preliminares hablan de un desprendimiento de aeronave o una prueba fallida de un inventor criminal con un perfil similar a [Master Machine](/personajes/master-machine/).»*
2. **Expediente B. Agresión con animal salvaje en barrio marginal.**
   *«La banda latina conocida como Los Reyes de la Corona afirma haber sido atacada en su propio territorio hace dos noches por una banda rival, señalando directamente a los moteros [Road Reapers](/lore/organizaciones/road-reapers/), que supuestamente les soltó un león. Ninguno de los implicados ha presentado denuncia formal. Únicamente consta el parte de urgencias del hospital por heridas de garras y mordeduras de gran tamaño en tres pandilleros.»*
3. **Expediente C. Altercado bajo el puente principal («El Gran Zortak»).**
   *«Un indigente habitual de los bajos del puente más reconocido de la ciudad lleva desde hace dos días deteniendo patrullas y peatones. Jura y perjura que un ser venido de las estrellas se le apareció entre luces en el cielo, le nombró El Gran Zortak, Defensor de la Tierra, y asegura que a partir de ahora todas las fuerzas del orden están bajo su jurisdicción.»*

*(Si algún PJ pregunta por las demás hojas del montón, son atestados rutinarios de hurtos, tráfico de poca monta y un seguimiento de un almacén de cobre que sirven de ruido de fondo policial).*

</details>

---

## Escena 2. La Investigación en la Calle

Los PJs tienen libertad total para abordar las tres pistas en el orden que prefieran, o incluso dividirse en dos grupos si quieren ir rápido. Las tres conducen al mismo punto final, **el escondite del Escuadrón Blitzkrieg**.

### Pista A. El Polígono Industrial (Restos de otro tiempo)

> *Una cinta policial blanca y azul ondea alrededor de un solar de grava entre dos naves de logística. Aunque Policía Científica ya se llevó las piezas más manejables, el suelo sigue sembrado de placas de acero remachado, bobinas de cobre retorcidas y fragmentos de cristal oscuro repartidos en un círculo casi perfecto de veinte metros. No hay ni rastro de cráter, ni árboles tronchados en el perímetro. Solo un ligero olor metálico, como a soldadura fría y carbón húmedo.*

![Escena acordonada en el polígono industrial con los restos de la máquina sin cráter de impacto](/aventuras/bad-boys-poligono.webp)
*Ayuda visual para la mesa del solar acordonado en el polígono industrial con las piezas de los años 40 y los marcadores de Policía Científica.*

Un agente de custodia les deja pasar en cuanto enseñan la autorización de Toro, aunque resopla y les advierte que no toquen nada sin guantes.

- **Percepción o Investigar.** Las piezas no cayeron desde el cielo. Los cortes son limpios en los bordes exteriores, como si una esfera invisible hubiera arrancado media máquina de otro lugar y la hubiera soltado a ras de suelo.
- **Mecánica o Ciencia (Ingeniería).** Esto no es tecnología moderna al estilo de [Master Machine](/personajes/master-machine/). Son remaches gruesos, válvulas de vacío, bobinas de cobre pesadas y cableado de los **años 40**, combinados con un núcleo metálico extraño que no encaja con la ingeniería convencional.
- **Historia, Idiomas (Alemán) u Ocultismo.** En una placa ennegrecida se distingue un número de serie troquelado en alemán (*«Projekt Schwelle 1942»*) y restos de grabados geométricos y rúnicos vinculados a la [**Ahnenerbe**](/lore/organizaciones/ahnenerbe/). Si algún PJ tiene sensibilidad mágica o arcana, percibe un residuo frío de energía **necronáutica** y restos de un salto por portal.
- **Computadoras / Comunicaciones (tirada destacada).** Cruzando el número de serie, las fotos de las piezas o los códigos troquelados en la dark web, un PJ experto localiza un informe escaneado y filtrado de 1942 sobre el «Proyecto Schwelle» en Stalingrado, un experimento clasificado de la [**Ahnenerbe**](/lore/organizaciones/ahnenerbe/) que buscaba abrir portales entre esferas y desapareció sin dejar rastro tras un colapso energético.
- **Rastreo o Percepción del entorno.** Junto a la valla trasera del solar, el alambre de espino está arrancado a lo bestia. Hay huellas de **cuatro individuos** saliendo a la carrera hacia el cauce del río y el puente cercano, una de ellas con marcas profundas de garras, junto a pequeñas gotas de sangre oscura y escarcha derretida.

### Pista B. El Barrio Marginal, el Hospital y los Road Reapers (El León)

Los PJs pueden empezar visitando a los heridos en el **hospital**, yendo al **barrio marginal** donde mandan **Los Reyes de la Corona** o tirando directamente del hilo de los [**Road Reapers**](/lore/organizaciones/road-reapers/).

- **En el hospital.** El médico de urgencias, o el atestado si convencen a enfermería, confirma que las heridas no son de navaja ni de perro de presa. Son desgarros profundos de garras retráctiles y una mordedura capaz de partir un antebrazo. Los dos pandilleros que siguen ingresados están aterrados y se niegan a hablar con «la pasma», a menos que los PJs demuestren que no son policías convencionales mediante Supervivencia: Bajos Fondos o Influencia.
- **En el barrio marginal.** El ambiente es tenso y media docena de [matones de Los Reyes de la Corona](/personajes/maton-reyes-de-la-corona/) vigilan las esquinas con bates y navajas bajo las órdenes de su [líder](/personajes/lider-reyes-de-la-corona/), convencidos de que los **Road Reapers** han iniciado una guerra territorial usando a uno de esos metahumanos marginados que suelen reclutar como «armas especiales». Si los PJs entran avasallando, puede estallar una trifulca callejera rápida, recordándoles que Toro les mirará los partes de lesiones. Si negocian o les dejan claro que buscan al mismo «monstruo», el cabecilla suelta detalles que **no cuadran con unos moteros normales**.
  - No llegaron en motos ni llevaban chupas de cuero con parches. Hace dos noches, cuatro tipos «rarísimos» aparecieron saliendo a pie desde la zona del río, llenos de hollín, magullados y vestidos con ropa destrozada.
  - Cuando la banda intentó cerrarles el paso en un callejón, **el más joven se transformó delante de sus ojos en una bestia enorme mitad hombre mitad león** (**Löwe**) y cargó contra ellos sin control.
  - Mientras tanto, un tipo rubio y helado (**Wirbelsturm**) levantó una ráfaga de viento gélido que reventó los cristales de dos coches, un grandullón con acento argentino (**Drache**) le gritaba órdenes a la bestia y una chica (**Blinker**) desapareció y reapareció en un destello para sacar a su compañero antes de que matara a nadie más.
  - **Clave táctica.** Los pandilleros señalan que el grupo se replegó hacia la zona de **viejas naves y el antiguo matadero** al final del barrio. Desde entonces nadie se acerca por allí, porque por la noche se oyen rugidos y el tiempo sobre esa manzana parece loco.
- **El capítulo local de los Road Reapers *(encuentro opcional o pista cruzada)*.** Si los PJs deciden ir al taller o garito de los [Road Reapers](/lore/organizaciones/road-reapers/) en las afueras para pedir cuentas por el ataque, se topan con un [Jefe Motero](/personajes/jefe-motero-road-reapers/) escoltado por tres o cuatro [Moteros Road Reapers](/personajes/motero-road-reapers/) con cadenas y armas cortas. Los moteros se ponen hechos una furia ante la acusación, lo que puede resolverse con tensión social o con una buena pelea de bar, pero dejan claro que **ellos no han atacado a Los Reyes de la Corona**. Si los PJs les aprietan o les convencen de que hay un tercero metido en su territorio, el Jefe Motero admite a regañadientes que **uno de sus vigías fue expulsado hace dos noches del antiguo almacén frigorífico del barrio** por un tipo que escupía escarcha y una bestia con garras. Los Road Reapers no tienen ni idea de quiénes son esos «chiflados extranjeros», pero no les importaría nada que el nuevo GOM les limpie la basura del patio.

![Plano táctico del barrio marginal y territorio de Los Reyes de la Corona](/aventuras/bad-boys-mapa-barrio.webp)
*Plano táctico del barrio marginal con la plaza central, el callejón del ataque, los coches destrozados, la esquina de vigías y la salida hacia el río y las naves.*

![Plano táctico del garito y taller del capítulo local de los Road Reapers](/aventuras/bad-boys-mapa-bar-moteros.webp)
*Plano táctico del garito y taller de los Road Reapers con el aparcamiento de motos, la barra, las mesas de billar, el taller, el despacho del jefe y la salida trasera.*

### Pista C. Bajo el Puente (El Gran Zortak)

> *Bajo el arco de hormigón del puente más emblemático de la ciudad, rodeado de carros de supermercado y cartones dispuestos como un trono, un hombre de unos cincuenta años con barba enmarañada se envuelve con solemnidad en una manta térmica dorada a modo de capa. En la cabeza lleva una diadema hecha con una antena de televisión rota. Al veros acercar, alza una escoba sin cepillo como si fuera un cetro.*
>
> *«¡Alto ahí, emisarios de la autoridad terrenal!», proclama con voz atronadora. «Yo soy **El Gran Zortak, Defensor de la Tierra**. El Ser de las Estrellas me otorgó el mando hace dos lunas y ordeno que me entreguéis vuestro informe de inmediato.»*

- **La verdad detrás del espectáculo.** El Gran Zortak, en realidad **Manolo**, un vecino sin hogar inofensivo y muy teatral, **no tiene ningún poder alienígena**. Es una falsa pista cómica, pero también un testigo privilegiado.
- **Cómo sacarle la información.** Si los PJs intentan reducirlo o burlarse de él, se cierra en banda y monta un escándalo llamando a los transeúntes. Si le siguen mínimamente la corriente («Mi señor Zortak, necesitamos su sabiduría cósmica»), le invitan a un café o un bocadillo y le tratan con respeto, Manolo se viene arriba y les cuenta exactamente lo que vio hace dos noches.
  - Primero vio el **«descenso del Ser de las Estrellas»**, que fue un fogonazo violeta gigantesco y un trueno seco sobre el polígono industrial (el colapso de **Die Schwelle**).
  - Unos diez minutos después, vio cruzar corriendo por la ribera bajo su puente a **«cuatro demonios de la tormenta y un león con pantalones»**, discutiendo a gritos. La chica («la bruja que parpadea») cojeaba y el del abrigo frío maldecía a los demás.
  - **Premio por tratar bien a Zortak.** Manolo conoce cada recoveco de esa zona del río y les señala **exactamente en qué nave abandonada se metieron** (el antiguo almacén frigorífico o matadero del borde del barrio). Además, les chiva que hay un **acceso trasero por un patio de carga y un muelle oxidado** desde el que pueden entrar sin cruzar la avenida principal.

---

## Escena 3. Asalto al Escondite de Blitzkrieg

> *El viejo almacén industrial al borde del barrio marginal parece muerto desde fuera, salvo por dos detalles imposibles. Los charcos de la entrada están congelados en pleno clima templado y, detrás del portón metálico abollado, resuena un golpe seco seguido de un gruñido grave que hace vibrar la chapa.*
>
> *Al asomaros por una claraboya rota o abrir paso desde el muelle trasero, veis la escena al completo. Entre cajas vacías y ganchos oxidados, un hombre corpulento de mirada feroz (**Drache**) discute a gritos con un tipo inmóvil y gélido alrededor del cual flota escarcha (**Wirbelsturm**). En un rincón, una joven pálida y agotada (**Blinker**) se sujeta la cabeza intentando concentrarse mientras chisporrotean pequeños arcos de luz a su alrededor. Y al fondo, tras una reja de carga reforzada con cadenas que ya empiezan a ceder, una silueta musculosa de melena salvaje y garras manchadas de sangre seca (**Löwe**) respira con rabia.*

![Plano táctico del antiguo almacén frigorífico usado como escondite por el Escuadrón Blitzkrieg](/aventuras/bad-boys-mapa-escondite.webp)
*Plano táctico del escondite del Escuadrón Blitzkrieg con el portón principal helado, la zona escarchada, las pasarelas metálicas a cuatro metros, la jaula de carga y el muelle trasero revelado por Zortak.*

### Estado del Escuadrón Blitzkrieg

El [**Escuadrón Blitzkrieg**](/lore/grupos/escuadron-blitzkrieg/) acaba de sobrevivir al infierno de Stalingrado (1942) y a un salto temporal traumático que les ha dejado sin recursos, sin contacto con el doctor Meyer y con los nervios al límite.

- **[Drache](/personajes/drache/).** Asume que los PJs son un equipo de captura del gobierno o rivales locales. Quiere aplastarlos rápido para proteger al grupo y no dudará en reventar el candado de la reja para soltar a **Löwe** si se ven superados.
- **[Löwe](/personajes/lowe/).** Está al límite de su **Equilibrio Mental (35)**. En cuanto estalle el combate o Drache le libere, entra en furia salvaje y ataca al objetivo más cercano o amenazador. Sin embargo, si algún PJ logra hablarle en mitad del caos o inmovilizarlo sin intentar matarlo, puede apelar a Ignacio, el chico que odia convertirse en monstruo, mediante una tirada enfrentada de Influencia contra su rabia.
- **[Wirbelsturm](/personajes/wirbelsturm/).** Convierte el interior de la nave en una cámara frigorífica con ráfagas de viento y granizo (penalizador de 30 a ataques a distancia y suelo resbaladizo en su zona, con tiradas de AGI/2 para mantener el equilibrio y/o evitar 2d10 de daño por el granizo). Si ve que el combate se pone perdido y Drache cae, **intentará escapar volando por su cuenta** sin mirar atrás.
- **[Blinker](/personajes/blinker/).** Está desgastada por el colapso de *Die Schwelle*. Sus saltos cortos dentro de la nave funcionan para flanquear o esquivar, pero **no puede abrir un portal de largo alcance** para sacar al equipo entero. Siente pánico real hacia Wirbelsturm y no quiere matar a nadie, así que si queda aislada o acorralada es la más propensa a rendirse.

### Rasgos tácticos de la nave

- **Pasarelas metálicas superiores (4 m de altura).** Permiten flanquear y disparar desde arriba, ideales si los PJs entraron por el muelle trasero que indicó Zortak.
- **Suelo escarchado por Wirbelsturm.** Obliga a tirar AGI/2 para mantener el equilibrio al moverse por la zona helada y evitar el impacto del granizo (2d10 de daño).
- **Jaula o cuarto de carga de Löwe.** Si los PJs logran bloquear o reforzar la puerta antes de que Drache la abra, retrasan uno o dos asaltos la entrada de la bestia, o evitan luchar contra los cuatro a la vez.

<details>
<summary>Nota del Guionista: equilibrar el combate y la entrada del Inspector Toro</summary>

El Escuadrón Blitzkrieg al completo es un equipo **muy peligroso** para PJs recién creados o poco optimizados, especialmente por el daño bruto de Drache y las 4 acciones de Löwe. Tienes válvulas de seguridad en ambos sentidos:

Si el combate se complica demasiado para los PJs:
1. **Desgaste del salto:** puedes empezar el combate con Blitzkrieg ya tocado, alrededor del 75 u 80 % de sus PV máximos, y con **Blinker** incapaz de sacarlos de la ciudad.
2. **Fricción interna:** Drache y Wirbelsturm se estorban y se desprecian. Wirbelsturm no arriesgará su pellejo por nadie y Blinker puede vacilar o rendirse si le dan una salida.
3. **Refuerzo épico del Inspector Toro:** si el combate se tuerce de verdad y un par de PJs están contra las cuerdas, haz que un coche patrulla derrape fuera y el **Inspector Toro** reviente el portón metálico de una embestida al grito de *«¡Policía Nacional, quieto todo el mundo!»*. Toro puede fijar a **Drache** o contener a **Löwe** cuerpo a cuerpo para que los PJs brillen rematando la escena sin robarles el protagonismo.

Si el grupo de PJs supera fácilmente al Escuadrón:
1. **Intensificación de Löwe:** tras llevar tanto tiempo atrapado en forma leonina y sufrir todo el estrés del viaje a través del Umbral, Löwe empieza a intensificar sus poderes y alcanza **Fuerza 119**, convirtiéndose en una bestia imparable que destroza coberturas y pilares a su paso.
2. **Combate a tres bandas:** haz irrumpir en el almacén a los **[Road Reapers](/lore/organizaciones/road-reapers/)** (dispuestos a ajustar cuentas por el vigía expulsado) o a **Los Reyes de la Corona** (buscando revancha por sus compañeros del hospital), desatando un combate caótico a tres bandas en el que los PJs también tendrán que evitar bajas civiles o detenciones frustradas.

</details>

---

## Epílogo y Consecuencias

Con el polvo asentándose en la nave y las sirenas de los refuerzos iluminando la calle en azul y rojo, el **Inspector Toro** pasea entre los escombros pasando revista a sus nuevos «contratistas».

- **Balance de daños (el momento *Bad Boys*).** Con el **Subinspector Morales** apuntando cada desperfecto en una libreta con media sonrisa agria, Toro evalúa con humor seco la factura del primer día y contrasta el estropicio con el mérito de haber neutralizado a una célula metahumana desaparecida desde el año 2000.
  - **Factura limpia (sin pelea en el bar motero, pocos daños estructurales y sin escándalo en redes).** Morales se queda sin munición sindical, Toro presume de ellos ante comisaría y sus multas o reclamaciones se reducen de forma notable.
  - **Factura estándar (portón reventado, algún coche dañado o trifulca menor en el barrio).** Toro les echa una bronca teatral delante de Morales, pero en privado les da una palmada en la espalda porque el resultado justifica el coste.
  - **Factura desastrosa (almacén medio derruido, pelea campal con los Road Reapers o vídeos virales).** El ayuntamiento y las aseguradoras echan humo y Morales pide el cierre inmediato del programa, pero la captura o expulsión del Escuadrón Blitzkrieg salva el contrato por los pelos y Toro les avisa de que no tendrán tanta suerte la próxima vez.
- **Bautismo del nuevo GOM.** En la barra del **Bar Pepe**, esta vez con la mayoría de los policías mirando a los PJs con un respeto nuevo y reticente, Toro levanta una cerveza sin alcohol y les anuncia que la iniciativa sigue adelante. Queda oficialmente estrenado el **GOM [código postal de la provincia]**, y Toro les lanza una última pregunta con media sonrisa. En Madrid al GOM 28 todo el mundo los llama *Los Irregulares*, así que deja en manos de los jugadores **bautizar a su equipo con su propio nombre oficioso** antes de que la prensa o el Subinspector Morales les pongan uno peor.
- **Semillas para próximas partidas.**
  - **El maletín genético de Blitzkrieg.** Entre las cajas del almacén aparece un maletín blindado abollado y chamuscado por el salto temporal, con varios viales de material genético mutante puro (algunos rotos y otros intactos, resto directo de [Hijos del Eje](/recursos/aventuras/hijos-del-eje/)). Policía Científica lo confisca bajo secreto, pero alguien en las altas esferas o en el mercado negro no tardará en preguntar por él.
  - **El rastro de Die Schwelle.** Los análisis de Policía Científica confirman que la chatarra del polígono corresponde a maquinaria alemana de 1942 con residuos energéticos imposibles. Si los PJs fueron directos al almacén sin pasar por el polígono, Toro les enseña este informe forense al cierre para encajar la última pieza del puzle. El hallazgo activa alarmas en Madrid y en archivos clasificados sobre la [Ahnenerbe](/lore/organizaciones/ahnenerbe/) y la desaparición de Heinrich Krauss.
  - **Supervivientes de Blitzkrieg.** Si **Wirbelsturm** o **Blinker** lograron escapar en el caos final, buscarán venganza o intentarán liberar a sus compañeros en un futuro traslado penitenciario.
  - **El Gran Zortak como informante recurrente.** A partir de hoy, Manolo está convencido de que los PJs son sus «paladines oficiales» y aparecerá de vez en cuando por comisaría con chivatazos callejeros sorprendentemente útiles.

---

## Dossiers Rápidos de PNJs

### Inspector Juan Castro («Toro»)
- **Perfil rápido en mesa.** `PV 170 · EQM 67 · DA Físico 75 (+20) · Mod. Fuerza 1d100+55 · 2 acc.` *(ver ficha completa en [Inspector Toro](/personajes/inspector-toro/))*.
- **Cómo interpretarlo.** Directo, socarrón, protector con los suyos y alérgico a los despachos. Pone música cañí en el coche patrulla para rebajar tensión y trata a los PJs como un sargento duro pero justo. Les bronquea por cada farola rota, pero da la cara por ellos ante los jefes y el sindicato.

### Subinspector Carlos Morales
- **Perfil rápido en mesa.** Usa las estadísticas de [Agente de Policía](/personajes/agente-de-policia/) (`PV 65 · EQM 70 · DA 0 (20 chaleco) · 2 acc.`).
- **Cómo interpretarlo.** Veterano, legalista y delegado sindical convencido de que los metahumanos sin placa son un peligro público y un insulto al cuerpo. No es corrupto ni malvado, pero vigilará con lupa cada destrozo del nuevo GOM y se convertirá en un rival burocrático estupendo si el grupo sigue jugando en campaña.

### El Gran Zortak (Manolo)
- **Perfil rápido en mesa.** `PV 30 · EQM 40 · No combatiente` *(Supervivencia: Bajos Fondos 75 %, Percepción 65 %, conoce todos los atajos y bajos del río)*.
- **Cómo interpretarlo.** Teatral, grandilocuente y totalmente inofensivo. Habla en tercera persona cuando se pone su «capa cósmica» de manta térmica, pero en el fondo es un tipo listo que ve todo lo que pasa por la noche bajo el puente y agradece que alguien le escuche con respeto.
