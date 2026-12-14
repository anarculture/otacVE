---
name: Centro de Sanación OTAC Venezuela
description: La piedra tallada de Montalbán como suelo, crema para leer y una sola arcilla para actuar.
colors:
  arcilla: "#A9512F"
  arcilla-550: "#B35733"
  arcilla-700: "#9A4828"
  arcilla-800: "#8C4023"
  arcilla-400: "#E79A76"
  arcilla-texto: "#FFF8EC"
  musgo: "#436244"
  musgo-400: "#86A07D"
  tinta: "#0A0A09"
  piedra: "#1D1D1B"
  piedra-800: "#2C2A26"
  piedra-700: "#3C3832"
  piedra-600: "#5B574D"
  piedra-500: "#857F70"
  piedra-300: "#C4BEAD"
  arena: "#E9E3D2"
  crema: "#F5F1E5"
  crema-50: "#FFFBEF"
  crema-bajada: "#FCEBBE"
  barra: "#14181B"
  barra-linea: "#414244"
  barra-texto: "#FEFFFF"
  error: "#8E1B2E"
typography:
  display:
    fontFamily: "STIX Two Text, Georgia, serif"
    fontSize: "calc(75.5 * min(100vw, 1600px) / 1376)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  display-telefono:
    fontFamily: "STIX Two Text, Georgia, serif"
    fontSize: "clamp(2.75rem, 13vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  afirmacion:
    fontFamily: "STIX Two Text, Georgia, serif"
    fontSize: "clamp(2.25rem, 1.6rem + 2.6vw, 4.25rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "STIX Two Text, Georgia, serif"
    fontSize: "clamp(1.75rem, 1.61rem + 0.57vw, 2.5rem)"
    fontWeight: 400
    lineHeight: 1.15
  title:
    fontFamily: "STIX Two Text, Georgia, serif"
    fontSize: "clamp(1.25rem, 1.15rem + 0.4vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.25
  bajada:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "clamp(1.1875rem, 1.1rem + 0.5vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.4
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1rem + 0.25vw, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.2
  nota:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  radio: "4px"
spacing:
  e1: "0.25rem"
  e2: "0.5rem"
  e3: "0.75rem"
  e4: "1rem"
  e5: "1.5rem"
  e6: "2rem"
  e7: "3rem"
  e8: "4rem"
  seccion: "clamp(4rem, 2.6rem + 6vw, 8rem)"
  margen: "clamp(1.25rem, 4vw, 3rem)"
components:
  button-primary:
    backgroundColor: "{colors.arcilla}"
    textColor: "{colors.arcilla-texto}"
    typography: "{typography.label}"
    rounded: "{rounded.radio}"
    padding: "0.5rem 1.5rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.arcilla-700}"
  button-primary-hover-piedra:
    backgroundColor: "{colors.arcilla-550}"
  button-primary-active:
    backgroundColor: "{colors.arcilla-800}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.tinta}"
    rounded: "{rounded.radio}"
    padding: "0.5rem 1.5rem"
    height: "3rem"
  button-secondary-piedra:
    backgroundColor: "transparent"
    textColor: "{colors.crema-50}"
    rounded: "{rounded.radio}"
  button-secondary-piedra-hover:
    backgroundColor: "{colors.piedra-800}"
  nav-bar-portada:
    backgroundColor: "transparent"
    textColor: "{colors.barra-texto}"
  nav-bar:
    backgroundColor: "{colors.barra}"
    textColor: "{colors.barra-texto}"
    height: "calc(75.5 * min(100vw, 1600px) / 1376)"
  nav-bar-telefono:
    backgroundColor: "{colors.barra}"
    textColor: "{colors.barra-texto}"
    height: "4rem"
  pisbi-card:
    backgroundColor: "{colors.crema}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.radio}"
    padding: "0 1rem 1.5rem"
  pisbi-card-hover:
    backgroundColor: "{colors.crema-50}"
  medicine-tile:
    backgroundColor: "{colors.piedra}"
    textColor: "{colors.crema-50}"
  input:
    backgroundColor: "{colors.crema-50}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.radio}"
    padding: "0.625rem 1rem"
    height: "3rem"
---

# Design System: Centro de Sanación OTAC Venezuela

## Overview

**Creative North Star: "La piedra tallada de Montalbán"**

El sitio se apoya en el petroglifo: el territorio y su antigüedad van antes que el descanso. La portada es la casa de la posada al amanecer bajo un velo de tinta; la piedra gris liquen, casi negra, es el suelo de los bloques oscuros y la talla vuelve como textura del cierre y en las teselas de medicinas. Sobre ella, y entre bloque y bloque, hay páginas de crema cálido para leer sin prisa. El tono es serio, antiguo y sobrio.

La voz la lleva una serif de alto contraste a un solo peso, con una palabra o frase en cursiva en los titulares mayores; todo lo demás es una sans callada. La jerarquía sale del tamaño, del suelo y del espacio, casi nunca del adorno: líneas de 1 px, esquinas de 4 px, sin sombras en las superficies. El color de acción es uno solo.

El momento distintivo es la entrada y su desplazamiento: la foto sale de la penumbra, las palabras del titular suben una por una y, al bajar, El centro pasa por encima de la portada quieta mientras la barra se vuelve opaca. Con movimiento reducido o sin JavaScript, todo está visible en su sitio. No debe parecer spa ni turismo, ni hospital frío. El logo queda intacto: sus colores sobre disco crema.

**Key Characteristics:**
- Suelos por bloque (piedra, crema, arena) que cambian todos los colores de una vez.
- Serif de peso 400 para titulares, sans para el resto; dos familias, ninguna más.
- Una arcilla, reservada a lo que se puede presionar o seguir.
- Musgo para detalles que no son acción: números y trazo de la línea de tiempo, confirmaciones.
- Fotografía propia a sangre y textura de piedra velada.
- Separación con líneas de 1 px y espacio amplio; la única serie de tarjetas son los PISBI más populares.

## Colors

Piedra casi negra y crema cálido en bloques grandes; arcilla y musgo en cantidades pequeñas.

### Primary
- **Arcilla** (#A9512F): relleno de los botones de acción y enlaces sobre crema (4,76 de contraste como enlace; 5,09 con el texto del botón). También el cursor de texto de los campos.
- **Arcilla encendida** (#B35733): puntero encima del botón sobre piedra y en la barra (4,60 con su texto).
- **Arcilla honda** (#9A4828): puntero encima del botón sobre crema y arena.
- **Arcilla quemada** (#8C4023): botón presionado en cualquier suelo, y enlaces sobre arena (5,70).
- **Arcilla clara** (#E79A76): enlaces de acción sobre piedra.
- **Crema de botón** (#FFF8EC): texto sobre arcilla.

### Secondary
- **Musgo** (#436244): número y trazo de la línea de tiempo sobre crema y arena, borde del aviso de envío y fondo de la selección de texto.
- **Musgo claro** (#86A07D): color de detalle asignado al suelo piedra.

### Neutral
- **Tinta** (#0A0A09): texto sobre crema y arena; nunca negro puro.
- **Piedra** (#1D1D1B): suelo de portada, bloques oscuros y pie.
- **Piedra 800** (#2C2A26): puntero encima del botón secundario sobre oscuro.
- **Piedra 700** (#3C3832): líneas sobre piedra, borde del botón secundario sobre claro y del aviso de emergencia.
- **Piedra 600** (#5B574D): texto secundario sobre crema y arena.
- **Piedra 500** (#857F70): borde de campos.
- **Piedra 300** (#C4BEAD): texto secundario sobre piedra, líneas sobre claro y borde del botón secundario sobre oscuro.
- **Arena** (#E9E3D2): suelo claro alterno.
- **Crema** (#F5F1E5): suelo claro principal y tarjetas PISBI.
- **Crema de titular** (#FFFBEF): texto sobre piedra, fondo de campos, paso resaltado de la línea de tiempo y tarjeta PISBI con el puntero encima.
- **Crema de bajada** (#FCEBBE): bajada de la portada.
- **Barra** (#14181B), **línea de barra** (#414244) y **texto de barra** (#FEFFFF): barra fija y menú del teléfono. La barra es transparente sobre la portada y opaca en cuanto el contenido llega a ella; el menú del teléfono siempre es opaco.
- **Error** (#8E1B2E): borde, icono y frase de los campos con error.

### Named Rules
**La Regla de la Arcilla.** La arcilla solo marca botones, enlaces y el cursor de texto. Nada decorativo va en arcilla. Los enlaces de la barra y del pie son crema: ahí la arcilla queda para el botón.

**La Regla del Suelo.** Cada bloque declara un suelo y hereda de él texto, texto secundario, enlace, detalle, línea y foco. Un componente no elige su color de texto: lo toma del suelo.

| Suelo | Texto | Secundario | Enlace | Detalle | Línea | Foco |
|---|---|---|---|---|---|---|
| Piedra | crema-50 | piedra-300 | arcilla-400 | musgo-400 | piedra-700 | crema-50 |
| Crema | tinta | piedra-600 | arcilla | musgo | piedra-300 | tinta |
| Arena | tinta | piedra-600 | arcilla-800 | musgo | piedra-300 | tinta |

**La Regla de la Zona Oscura.** El texto y los botones sobre la foto van con velo. La portada lleva un velo de tinta del 72 % arriba, 52 % en el centro y 66 % abajo, que también deja leer la barra transparente; las teselas, uno que pasa del 10 al 72 % hacia el nombre. Sobre piedra plana el botón da 3,14 contra el fondo; sin velo, en las zonas claras de una foto, baja demasiado.

## Typography

**Display Font:** STIX Two Text (con reservas ajustadas sobre Georgia y Noto Serif)
**Body Font:** Public Sans (con reservas ajustadas sobre Arial y Roboto)

**Character:** Una serif de publicación científica, de alto contraste y cursiva propia, con una sans neutra que se lee bien en pantallas pequeñas. Las dos se sirven desde el propio sitio en tres archivos, unos 60 KB en total, con las reservas medidas para que el texto no salte.

### Hierarchy
- **Display** (400, fórmula de portada, 1.15): titular de la portada, en una sola línea desde 60rem. Llega a unos 88 px, a partir de 1600 px de ancho. Por debajo de 60rem usa la versión de teléfono, de 44 a 72 px y en varias líneas.
- **Afirmación** (400, de 36 a 68 px, 1.1): una frase grande por bloque, en los bloques que la llevan. El título de las páginas interiores usa el mismo tamaño con línea 1.08.
- **Headline** (400, de 28 a 40 px, 1.15): títulos de sección. El nombre de cada tesela de medicina va en serif de 24 a 36 px, línea 1.1.
- **Title** (400, de 20 a 24 px, 1.25): subtítulos, títulos de los pasos y de las tarjetas PISBI. El mismo tamaño, con línea 1.3, lleva el subtítulo de PISBI; las citas del carrusel van en un rango cercano, de 18 a 22 px con línea 1.45, y las preguntas de 19 a 24 px.
- **Bajada** (400, de 19 a 24 px, 1.4): compromisos de seguridad y bajada de portada en teléfono. Desde 60rem la bajada de portada mide 23 unidades de portada, con línea 1.47.
- **Body** (400, de 17 a 19 px, 1.6): texto corrido, con medida máxima de 62ch. Los avisos de salud van en cuerpo o más grande, en peso 600 cuando van dentro de un programa.
- **Label** (600, 17 px, 1.2): botones, sin mayúsculas forzadas. En portada y en la barra, desde 60rem, baja a 500 y escala con la unidad de portada.
- **Nota** (400, 16 px): nota junto al botón, etiquetas de campo, créditos de artículos, ruta de navegación y pie.

### Named Rules
**La Regla de la Cursiva.** Como máximo una palabra o frase en cursiva por titular («sentir», «derecho humano», «valoración»). Fuera de los titulares, la cursiva serif es la voz citada de una persona.

**La Regla del Peso Único.** La serif va siempre en 400. El énfasis de peso (500 y 600) vive solo en la sans: botones, enlaces de acción y avisos de salud.

**La Regla del Quiebre.** Titulares con líneas equilibradas, párrafos con quiebre cuidado, y enlaces dentro de texto siempre subrayados.

## Layout

Marco central de 74rem como máximo, con margen lateral fluido (de 20 a 48 px). Las secciones respiran con un relleno vertical de 64 a 128 px. Un solo quiebre estructural, en 60rem: por debajo, una columna; por encima, doce columnas con 2rem de separación.

La composición base es asimétrica: título en 4 columnas, contenido en 8. El título queda fijo mientras pasa el contenido en las secciones largas (PISBI, seguridad, preguntas). Las variantes son texto 5 y foto 7 a sangre, texto 7 y foto 5, filas 4 y 8, y bloques piedra con el contenido corrido un tercio a la derecha. Contacto usa tres columnas de 5, 4 y 3 partes. Los formularios no pasan de 30rem.

La portada ocupa la pantalla completa (100svh) en todo ancho, con titular, bajada y dos botones centrados en el medio. Desde 60rem se mide con una unidad propia: un píxel de una lámina de 1376 px, que crece con la ventana hasta 1600 px. De esa unidad salen el alto de la barra (75.5), el titular (75.5) y los botones (252 de ancho mínimo). En teléfono en vertical la foto usa un recorte propio, centrado en la casa. La media es intercambiable: un video (`autoplay muted loop playsinline`, con póster) entra en lugar de la foto y cubre igual.

Cómo iniciar es una línea de tiempo: en teléfono, cuatro pasos en columna con el trazo vertical; desde 60rem, en fila de cuatro con el trazo horizontal. Los PISBI más populares van en una rejilla de tarjetas de 15.5rem como mínimo; por debajo de 40rem cada tarjeta pone su imagen a la izquierda, en un cuadrado de 4.5rem. Medicinas es un mosaico sin título visible: dos columnas con la quinta tesela a lo ancho en teléfono, cinco columnas desde 60rem.

El texto se alinea a la izquierda en todo el sitio; solo se centra la portada. El ritmo alterna crema y arena con bloques de piedra. El espacio entre grupos es mayor que dentro del grupo: 1rem entre párrafos, 2rem antes de un subtítulo o de una acción, 3rem antes de una lista. Todo destino de toque mide al menos 44 px; los botones de sección, 48 px. Al saltar a una sección se reserva el alto de la barra más 1rem.

## Elevation & Depth

Superficies planas. La profundidad sale de la superposición y del cambio de suelo: la portada queda quieta y El centro, con el resto del sitio, le pasa por encima. Esto ocurre desde 60rem de ancho y 36rem de alto, sin movimiento reducido.

### Shadow Vocabulary
- **Flotante** (`box-shadow: 0 2px 4px rgb(10 10 9 / 0.18), 0 16px 40px rgb(10 10 9 / 0.24)`): solo el menú desplegado del teléfono.
- **Penumbra de texto** (`text-shadow: 0 1px 8px rgb(10 10 9 / 0.75)`): titular y bajada de la portada y nombre de las teselas, para leerse sobre la foto. No se usa fuera de foto.

### Named Rules
**La Regla de la Superposición.** Una superficie se eleva montándose sobre otra, no con sombra. La sombra de caja queda para lo que flota de verdad sobre la página.

## Shapes

Esquina mínima de 4 px en botones, campos, avisos, tarjetas PISBI y foco; el espacio de imagen de la tarjeta solo redondea arriba. Las fotos a sangre, las de columna y las teselas van con esquina recta. Los únicos círculos son el disco crema del logo y el número de cada paso de la línea de tiempo.

Las líneas separan: 1 px del color de línea del suelo, encima de cada componente de PISBI, compromiso o pregunta. Los bordes de 2 px encierran lo que se puede presionar o llenar (botón secundario, campo) y los avisos que no deben pasarse por alto (emergencia, confirmación de envío).

**Textura de piedra.** El cierre (Contacto) lleva la talla como fondo, bajo un velo de piedra al 62 % que desde el 60 % del alto se funde hasta la piedra plana, para unirse con lo que sigue. En teléfono usa un recorte más ligero.

## Components

Firmes y sobrios: cambian de color, no de forma ni de posición.

### Buttons
- **Shape:** esquina mínima (4 px), alto mínimo de 48 px (44 px en la barra), borde de 2 px reservado aunque sea transparente.
- **Primary:** arcilla con texto crema de botón, relleno de 0.5rem por 1.5rem. Uno por bloque, siempre con el mismo texto de acción; en los bloques de contenido lleva al lado la nota «Por WhatsApp».
- **Hover / Focus:** arcilla honda sobre claro, arcilla encendida sobre piedra y barra, arcilla quemada al presionar; cambio de color en 0.2s con la curva del sistema. Foco: contorno de 3 px separado 3 px, en el color de foco del suelo.
- **Secondary:** sin relleno, borde de 2 px (piedra 700 sobre claro, piedra 300 sobre oscuro), peso 500. Puntero encima: tinta al 6 % sobre claro, piedra 800 sobre oscuro. Es «Cómo iniciar» en la portada, la postulación, «Volver al inicio» y el botón de la barra en las páginas con formulario, donde el primario es el envío.
- **Tertiary:** enlace subrayado de 1 px, peso 500, área de 44 px. Al pasar el puntero el subrayado sube a 2 px.

### Cards / Containers
- **Tarjeta PISBI:** crema sobre arena, 4 px, sin sombra ni borde. Arriba, un espacio de imagen 3:2 que espera la foto de cada programa; debajo, el nombre en serif y la descripción en texto secundario. Toda la tarjeta es el enlace (el del nombre se extiende a toda su superficie): con el puntero encima pasa a crema de titular y subraya el nombre; con foco de teclado lleva el contorno común alrededor de la tarjeta. Son las únicas tarjetas del sitio.
- **Tesela de medicina:** imagen a sangre en 4:5 con velo que oscurece hacia abajo y el nombre en serif crema abajo a la izquierda. Toda la tesela es el enlace; con el puntero encima el velo baja al 75 % y el nombre se subraya. El foco va por dentro (desplazado −3 px).
- **Filas:** los componentes de los PISBI, los compromisos y las listas van como filas con línea superior, no como tarjetas. Relleno vertical de 0.75rem en componentes y 1rem en compromisos y listas.
- **Aviso de emergencia:** borde de 2 px piedra 700, 4 px, relleno de 1.5rem, texto en cuerpo.

### Inputs / Fields
- **Style:** etiqueta arriba en piedra 600 a 16 px; campo de 48 px, fondo crema de titular, borde de 2 px piedra 500, 4 px, cursor de texto arcilla. El área de texto mide 8rem como mínimo y solo crece en vertical.
- **Focus:** el contorno común de 3 px.
- **Error / Disabled:** borde y frase en color de error, con icono circular antes de una frase que dice qué corregir. Se revisa al salir del campo, el botón nunca se bloquea y el foco va al primer error. Confirmación: borde de 2 px musgo, 4 px.

### Navigation
- **Barra:** fija. Sobre la portada es transparente; en cuanto El centro llega a ella se vuelve opaca, con línea inferior de 1 px, en 0.3s de opacidad. Sin JavaScript queda siempre opaca. Logo en disco y nombre a la izquierda; cinco enlaces y botón a la derecha. El enlace de la sección actual y el que tiene el puntero encima se subrayan, separados 0.4em. Escala con la unidad de portada; su texto no baja de 15 px.
- **Teléfono:** barra de 4rem con nombre corto, la palabra «Menú» y el botón con texto corto siempre visible. El menú baja opaco a todo el ancho, con filas de 48 px. El nombre corto desaparece por debajo de 22.5rem.
- **Pie:** piedra, línea superior de 1 px (sin ella en páginas interiores), lema en piedra 300 y enlaces crema subrayados.
- **Páginas interiores:** suelo crema, ruta «Inicio / página» en nota y título con tamaño de afirmación.

### Línea de tiempo
Cuatro pasos unidos por un trazo de 2 px en color de línea. Cada número va en serif de 1.5rem dentro de un círculo de 3rem con borde de 2 px en el color de detalle. Al bajar por la sección, el trazo se llena en color de detalle de un paso al siguiente; con movimiento reducido o sin JavaScript está lleno desde el principio. Con el puntero encima o con foco de teclado, el paso se resalta con un panel crema de titular detrás y el círculo crece a 1.12 en 0.3s. Cada paso recibe foco con Tab, en orden de 1 a 4. La numeración se usa porque los pasos tienen orden.

### Carrusel de citas
Sin JavaScript, las citas van una debajo de otra. Con él, se ve una a la vez, con su pie, y debajo los controles. El bloque mide lo que la cita más larga, para que los controles no salten, y las cortas se apoyan abajo, junto a ellos. Controles: Pausar, anterior, la cuenta «1 / 3» y siguiente, de 44 px como mínimo. Avanza cada 9 s y se detiene mientras el puntero está encima, el foco está dentro, la pestaña está oculta o la persona pulsó Pausar. Con movimiento reducido no avanza solo y no muestra Pausar. Se navega también con las flechas del teclado y deslizando el dedo. El cambio funde y desliza 1.5rem en 0.5s; los lectores de pantalla anuncian la cita nueva solo cuando la cambia la persona.

### Preguntas
Desplegable nativo. Pregunta en serif a la izquierda y signo más trazado de 18 px (1.5 de trazo) a la derecha, que gira 45 grados en 0.3s al abrir. Alto mínimo de 4rem, línea entre preguntas.

### Entrada de portada
La foto sale de la penumbra en 0.9s. Las palabras suben 0.35em con opacidad en 0.7s, con 80 ms entre una y otra desde los 200 ms. Después entran la bajada (0.6s, desde los 0.7s) y las acciones (0.6s, desde los 0.8s). Curva única: `cubic-bezier(0.16, 1, 0.3, 1)`. Las animaciones solo usan `transform` y `opacity`; las transiciones de los botones, color.

## Do's and Don'ts

### Do:
- **Do:** asigna un suelo (piedra, crema o arena) a cada bloque nuevo y deja que sus colores se hereden.
- **Do:** usa arcilla quemada (#8C4023) para enlaces sobre arena; la arcilla base no llega a 4,5 ahí.
- **Do:** pon texto y botones sobre zona oscura de la foto, o añade velo.
- **Do:** separa listas con líneas de 1 px y espacio; las tarjetas quedan para los PISBI más populares.
- **Do:** deja las advertencias de salud en cuerpo o más grande, en línea propia.
- **Do:** mantén el foco de 3 px separado 3 px en el color del suelo y 44 px como mínimo en todo destino de toque.
- **Do:** usa la curva del sistema y deja todo visible con movimiento reducido o sin JavaScript.
- **Do:** muestra el logo en sus colores sobre el disco crema, también sobre la barra.

### Don't:
- **Don't:** uses arcilla como adorno, fondo de sección, número o icono.
- **Don't:** uses negro puro ni blanco puro como valores de interfaz.
- **Don't:** pongas sombra de caja a tarjetas, botones o barra.
- **Don't:** añadas una tercera familia ni otro peso de la serif.
- **Don't:** centres texto fuera de la portada.
- **Don't:** dejes la barra transparente fuera de la portada: al bajar se leerían títulos y botones por debajo.
- **Don't:** uses foto de descanso de spa, postal de turismo ni blanco de clínica, ni imaginería psicodélica o exótica de la medicina nativa.
- **Don't:** alteres el logo.
