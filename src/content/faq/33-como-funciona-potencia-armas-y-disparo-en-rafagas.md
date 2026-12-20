---
question: ¿Cómo funciona la Potencia (Pot.) de las armas de fuego y cómo se divide al disparar en ráfagas?
tags:
  - reglas-basicas
  - combate
  - armas-de-fuego
category: reglas
order: 33
updatedDate: 2026-12-20
---
## Respuesta corta

La **Potencia (Pot.)** es un bonificador fijo que **siempre se suma al daño base** del tipo de arma (tipo cinético). En un disparo normal contra un único objetivo, el daño total es **Daño base + Potencia**.

Cuando se realiza un **disparo en ráfagas** contra varios objetivos (en una sola acción, disponible para **subfusiles, fusiles de asalto y ametralladoras**), la **Potencia se divide entre el número de blancos** y a ese resultado se le suma el daño base del arma por cada objetivo alcanzado, aplicando un penalizador a las tiradas de ataque que se dobla con cada blanco adicional.

## Respuesta larga

### 1. Qué es la Potencia en un disparo normal

En las armas de fuego, cada categoría tiene un **daño base** (considerado ataque cinético) y cada modelo concreto añade su **Potencia (Pot.)** como bonificador directo al daño:

| Tipo de arma | Daño base | Permite ráfagas |
| :--- | :--- | :--- |
| Pistola | `2d10` | No |
| Revólver | `1d10x2` | No |
| Escopeta* | `3d10` | No |
| Rifle | `2d10x2` | No |
| Subfusil | `1d10x2` | Sí |
| Fusil de asalto | `1d10x3` | Sí |
| Ametralladora | `1d10x5` | Sí |

*\*Las escopetas añaden además +20 al daño a quemarropa o en distancia corta.*

Por ejemplo, un fusil de asalto con **Potencia 24** dispara contra un solo objetivo y causa **`1d10x3 + 24`** puntos de daño.

### 2. Cómo se divide la Potencia en el disparo en ráfagas

El disparo en ráfagas permite impactar a varios blancos con **un mismo disparo (una sola acción)**. Solo pueden hacerlo **subfusiles, fusiles de asalto y ametralladoras**, siguiendo la tabla oficial:

| Tipo de arma | Nº de blancos | Modificador al disparo | Daño por blanco |
| :--- | :---: | :---: | :--- |
| Subfusil | 2 | `-20` | `POT/2 + 1d10x2` |
| Subfusil | 3 | `-40` | `POT/3 + 1d10x2` |
| Subfusil | 4 | `-80` | `POT/4 + 1d10x2` |
| Fusil de asalto | 2 | `-10` | `POT/2 + 1d10x3` |
| Fusil de asalto | 3 | `-20` | `POT/3 + 1d10x3` |
| Fusil de asalto | 4 | `-40` | `POT/4 + 1d10x3` |
| Fusil de asalto | 5 | `-80` | `POT/5 + 1d10x3`* |
| Ametralladora | 2 | `-5` | `POT/2 + 1d10x5` |
| Ametralladora | 3 | `-10` | `POT/3 + 1d10x5` |
| Ametralladora | 4 | `-20` | `POT/4 + 1d10x5` |
| Ametralladora | 5 | `-40` | `POT/5 + 1d10x5` |
| Ametralladora | 6 | `-80` | `POT/6 + 1d10x5` |

**Nota:** En el manual básico hay una errata en la pag. 302 en la fila de 5 blancos de Fusil de asalto, la tabla impresa muestra `POT/4 + 1d10x3`, pero el texto de la regla especifica que la POT del arma se divide siempre entre el número de blancos.

### 3. Reglas clave al resolver una ráfaga

- **Penalizador creciente:** el modificador al disparo se dobla cada vez que se añade un blanco más.
- **Separación máxima de 2 metros:** cada blanco debe estar como máximo a **2 metros** del siguiente. Si hay mayor distancia entre ellos, cada segmento adicional de 2 metros cuenta como si fuera otro blanco a la hora de calcular los modificadores.
- **Una tirada de ataque por blanco:** aunque toda la ráfaga gasta una sola acción, el jugador realiza una tirada de disparo independiente para cada objetivo (puede acertar a unos y fallar a otros).
- **Una tirada de daño por objetivo alcanzado:** se tira el daño por separado para cada blanco impactado, de modo que cada personaje recibe un resultado distinto.
- **Dispersión:** debido a la dispersión de las ráfagas, el Guionista puede determinar que algún blanco no previsto resulte alcanzado.

### Ejemplo práctico en partida

Puedes ver esta regla aplicada paso a paso en la Escena 2 del actual play [Antes del Umbral, el último golpe del Escuadrón Blitzkrieg](/lore/actual-plays/antes-del-umbral/), donde un mercenario dispara un **subfusil medio (Potencia 50)** en ráfaga contra **Drache y Löwe** (2 blancos situados a menos de 2 metros entre sí):

- Gasta **una sola acción**, pero realiza **2 tiradas de ataque independientes** aplicando un modificador de **`-20`** por ráfaga de subfusil a 2 blancos (además del resto de modificadores de alcance y movimiento).
- La Potencia del subfusil medio se divide entre los 2 blancos: **`50 / 2 = 25`**.
- Por cada objetivo impactado, tira el daño por separado aplicando **`25 + 1d10x2`** (obteniendo `43 PVs` contra Drache y `39 PVs` contra Löwe).

**Referencias:** _Superhéroes INC., tercera edición_, páginas **124–125**, «Armamento: Armas de fuego» y tabla de modelos base; y página **302**, «Disparo en ráfagas».
