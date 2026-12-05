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
  musgo-portada: "#9DB694"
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
  nav-bar:
    backgroundColor: "{colors.barra}"
    textColor: "{colors.barra-texto}"
    height: "calc(75.5 * min(100vw, 1600px) / 1376)"
  nav-bar-telefono:
    backgroundColor: "{colors.barra}"
    textColor: "{colors.barra-texto}"
    height: "4rem"
  method-card:
    backgroundColor: "{colors.crema}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.radio}"
    padding: "3rem 1.5rem 0"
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

El sitio se apoya en el petroglifo: el territorio y su antigüedad van antes que el descanso. La piedra gris liquen, casi negra, es el suelo de la portada y vuelve como textura en los bloques oscuros. Sobre ella, y entre bloque y bloque, hay páginas de crema cálido para leer sin prisa. El tono es serio, antiguo y sobrio.

La voz la lleva una serif de alto contraste a un solo peso, con una palabra o frase en cursiva en los titulares mayores; todo lo demás es una sans callada. La jerarquía sale del tamaño, del suelo y del espacio, casi nunca del adorno: líneas de 1 px, esquinas de 4 px, sin sombras en las superficies. El color de acción es uno solo.

El momento distintivo es la entrada y su desplazamiento: la piedra sale de la penumbra, las palabras del titular suben una por una y, al bajar, la tarjeta crema del método pasa por encima de la piedra quieta. Con movimiento reducido o sin JavaScript, todo está visible en su sitio. No debe parecer spa ni turismo, ni hospital frío. El logo queda intacto: sus colores sobre disco crema.

**Key Characteristics:**
- Suelos por bloque (piedra, crema, arena) que cambian todos los colores de una vez.
- Serif de peso 400 para titulares, sans para el resto; dos familias, ninguna más.
- Una arcilla, reservada a lo que se puede presionar o seguir.
- Musgo para detalles que no son acción: números, línea de lugar, confirmaciones.
- Fotografía propia a sangre y textura de piedra velada.
- Separación con líneas de 1 px y espacio amplio, sin tarjetas en serie.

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
- **Musgo** (#436244): números de pasos sobre crema y arena, borde del aviso de envío y fondo de la selección de texto.
- **Musgo claro** (#86A07D): color de detalle asignado al suelo piedra.
- **Musgo de portada** (#9DB694): línea de lugar sobre la foto, más claro que el musgo de piedra para leerse sobre la talla.

### Neutral
- **Tinta** (#0A0A09): texto sobre crema y arena; nunca negro puro.
- **Piedra** (#1D1D1B): suelo de portada, bloques oscuros y pie.
- **Piedra 800** (#2C2A26): puntero encima del botón secundario sobre oscuro.
- **Piedra 700** (#3C3832): líneas sobre piedra, borde del botón secundario sobre claro y del aviso de emergencia.
- **Piedra 600** (#5B574D): texto secundario sobre crema y arena.
- **Piedra 500** (#857F70): borde de campos.
- **Piedra 300** (#C4BEAD): texto secundario sobre piedra, líneas sobre claro y borde del botón secundario sobre oscuro.
- **Arena** (#E9E3D2): suelo claro alterno.
- **Crema** (#F5F1E5): suelo claro principal y tarjeta del método.
- **Crema de titular** (#FFFBEF): texto sobre piedra y fondo de campos.
- **Crema de bajada** (#FCEBBE): bajada de la portada.
- **Barra** (#14181B), **línea de barra** (#414244) y **texto de barra** (#FEFFFF): barra fija y menú del teléfono, opacos.
- **Error** (#8E1B2E): borde, icono y frase de los campos con error.

### Named Rules
**La Regla de la Arcilla.** La arcilla solo marca botones, enlaces y el cursor de texto. Nada decorativo va en arcilla. Los enlaces de la barra y del pie son crema: ahí la arcilla queda para el botón.

**La Regla del Suelo.** Cada bloque declara un suelo y hereda de él texto, texto secundario, enlace, detalle, línea y foco. Un componente no elige su color de texto: lo toma del suelo.

| Suelo | Texto | Secundario | Enlace | Detalle | Línea | Foco |
|---|---|---|---|---|---|---|
| Piedra | crema-50 | piedra-300 | arcilla-400 | musgo-400 | piedra-700 | crema-50 |
| Crema | tinta | piedra-600 | arcilla | musgo | piedra-300 | tinta |
| Arena | tinta | piedra-600 | arcilla-800 | musgo | piedra-300 | tinta |

**La Regla de la Zona Oscura.** El texto y los botones sobre la foto van en zonas oscuras o con velo. Sobre piedra plana el botón da 3,14 contra el fondo; en las zonas claras de la talla baja demasiado.

## Typography

**Display Font:** STIX Two Text (con reservas ajustadas sobre Georgia y Noto Serif)
**Body Font:** Public Sans (con reservas ajustadas sobre Arial y Roboto)

**Character:** Una serif de publicación científica, de alto contraste y cursiva propia, con una sans neutra que se lee bien en pantallas pequeñas. Las dos se sirven desde el propio sitio en tres archivos, unos 60 KB en total, con las reservas medidas para que el texto no salte.

### Hierarchy
- **Display** (400, fórmula de portada, 1.15): titular de la portada, en una sola línea desde 60rem. Llega a unos 88 px, a partir de 1600 px de ancho. Por debajo de 60rem usa la versión de teléfono, de 44 a 72 px y en varias líneas.
- **Afirmación** (400, de 36 a 68 px, 1.1): una frase grande por bloque, en los bloques que la llevan. El título de las páginas interiores usa el mismo tamaño con línea 1.08.
- **Headline** (400, de 28 a 40 px, 1.15): títulos de sección. El gancho de la tarjeta del método mide 32 unidades de portada, en una línea.
- **Title** (400, de 20 a 24 px, 1.25): subtítulos. El mismo tamaño, con línea 1.3 a 1.35, lleva las frases en serif dentro del texto: entrada del método, cita y voz en cursiva. Las preguntas van en un rango muy cercano, de 19 a 24 px.
- **Bajada** (400, de 19 a 24 px, 1.4): compromisos de seguridad y bajada de portada en teléfono. Desde 60rem la bajada de portada mide 23 unidades de portada, con línea 1.47.
- **Body** (400, de 17 a 19 px, 1.6): texto corrido, con medida máxima de 62ch. Los avisos de salud van en cuerpo o más grande, en peso 600 cuando van dentro de un programa.
- **Label** (600, 17 px, 1.2): botones, sin mayúsculas forzadas. En portada y en la barra, desde 60rem, baja a 500 y escala con la unidad de portada.
- **Nota** (400, 16 px): nota junto al botón, etiquetas de campo, créditos de artículos, ruta de navegación y pie.

### Named Rules
**La Regla de la Cursiva.** Como máximo una palabra o frase en cursiva por titular («la vida», «derecho humano», «valoración»). Fuera de los titulares, la cursiva serif es la voz citada de una persona.

**La Regla del Peso Único.** La serif va siempre en 400. El énfasis de peso (500 y 600) vive solo en la sans: botones, enlaces de acción y avisos de salud.

**La Regla del Quiebre.** Titulares con líneas equilibradas, párrafos con quiebre cuidado, y enlaces dentro de texto siempre subrayados.

## Layout

Marco central de 74rem como máximo, con margen lateral fluido (de 20 a 48 px). Las secciones respiran con un relleno vertical de 64 a 128 px. Un solo quiebre estructural, en 60rem: por debajo, una columna; por encima, doce columnas con 2rem de separación.

La composición base es asimétrica: título en 4 columnas, contenido en 8. El título queda fijo mientras pasa el contenido en las secciones largas (pasos, seguridad, preguntas). Las variantes son texto 5 y foto 7 a sangre, texto 7 y foto 5, filas 4 y 8, y bloques piedra con el contenido corrido un tercio a la derecha. Contacto usa tres columnas de 5, 4 y 3 partes. Los formularios no pasan de 30rem.

La portada se mide con una unidad propia: un píxel de una lámina de 1376 px, que crece con la ventana hasta 1600 px. De esa unidad salen el alto de la barra (75.5), el titular (75.5), el alto de portada (708), la tarjeta (925 de ancho, montada 66.5) y sus cuatro pasos en columnas medidas de 182, 214.5, 239 y el resto, con sangría de 79. En teléfono la portada ocupa al menos 48rem o la pantalla completa, el petroglifo se ancla abajo con un recorte propio y el texto va en la zona oscura superior.

El texto se alinea a la izquierda en todo el sitio; solo se centran la portada y el gancho de la tarjeta. El ritmo alterna crema y arena con bloques de piedra. El espacio entre grupos es mayor que dentro del grupo: 1rem entre párrafos, 2rem antes de un subtítulo o de una acción, 3rem antes de una lista. Todo destino de toque mide al menos 44 px; los botones de sección, 48 px. Al saltar a una sección se reserva el alto de la barra más 1rem.

## Elevation & Depth

Superficies planas. La profundidad sale de la superposición y del cambio de suelo: la tarjeta crema monta sobre la foto, la portada queda quieta y el resto del sitio le pasa por encima. Esto ocurre desde 60rem de ancho y 36rem de alto, sin movimiento reducido.

### Shadow Vocabulary
- **Flotante** (`box-shadow: 0 2px 4px rgb(10 10 9 / 0.18), 0 16px 40px rgb(10 10 9 / 0.24)`): solo el menú desplegado del teléfono.
- **Penumbra de texto** (`text-shadow: 0 1px 8px rgb(10 10 9 / 0.75)`): textos y enlace de la portada, para leerse sobre la talla. No se usa fuera de foto.

### Named Rules
**La Regla de la Superposición.** Una superficie se eleva montándose sobre otra, no con sombra. La sombra de caja queda para lo que flota de verdad sobre la página.

## Shapes

Esquina mínima de 4 px en botones, campos, avisos y foco. La tarjeta del método solo redondea arriba, porque por abajo se une al suelo crema. Las fotos a sangre y las de columna van con esquina recta; el único círculo es el disco crema del logo.

Las líneas separan: 1 px del color de línea del suelo, encima de cada fila, paso, pregunta o medicina. Los bordes de 2 px encierran lo que se puede presionar o llenar (botón secundario, campo) y los avisos que no deben pasarse por alto (emergencia, confirmación de envío).

**Textura de piedra.** Medicinas y Contacto llevan la talla como fondo, bajo un velo de piedra al 62 % que desde el 60 % del alto se funde hasta la piedra plana, para unirse con lo que sigue. En teléfono usa un recorte más ligero.

## Components

Firmes y sobrios: cambian de color, no de forma ni de posición.

### Buttons
- **Shape:** esquina mínima (4 px), alto mínimo de 48 px (44 px en la barra), borde de 2 px reservado aunque sea transparente.
- **Primary:** arcilla con texto crema de botón, relleno de 0.5rem por 1.5rem. Uno por bloque, siempre con el mismo texto de acción; en los bloques de contenido lleva al lado la nota «Por WhatsApp».
- **Hover / Focus:** arcilla honda sobre claro, arcilla encendida sobre piedra y barra, arcilla quemada al presionar; cambio de color en 0.2s con la curva del sistema. Foco: contorno de 3 px separado 3 px, en el color de foco del suelo.
- **Secondary:** sin relleno, borde de 2 px (piedra 700 sobre claro, piedra 300 sobre oscuro), peso 500. Puntero encima: tinta al 6 % sobre claro, piedra 800 sobre oscuro. Es la postulación, «Volver al inicio» y el botón de la barra en las páginas con formulario, donde el primario es el envío.
- **Tertiary:** enlace subrayado de 1 px, peso 500, área de 44 px. Al pasar el puntero el subrayado sube a 2 px.

### Cards / Containers
- **Tarjeta del método:** crema, 4 px solo arriba, sin sombra ni borde, centrada y montada sobre la portada. Lleva el gancho en serif y cuatro pasos con número musgo. Es la única tarjeta del sitio.
- **Filas:** áreas de atención y listas van como filas con línea superior, no como tarjetas. Relleno vertical de 2rem en programas, 1.5rem en pasos y 1rem en listas.
- **Aviso de emergencia:** borde de 2 px piedra 700, 4 px, relleno de 1.5rem, texto en cuerpo.

### Inputs / Fields
- **Style:** etiqueta arriba en piedra 600 a 16 px; campo de 48 px, fondo crema de titular, borde de 2 px piedra 500, 4 px, cursor de texto arcilla. El área de texto mide 8rem como mínimo y solo crece en vertical.
- **Focus:** el contorno común de 3 px.
- **Error / Disabled:** borde y frase en color de error, con icono circular antes de una frase que dice qué corregir. Se revisa al salir del campo, el botón nunca se bloquea y el foco va al primer error. Confirmación: borde de 2 px musgo, 4 px.

### Navigation
- **Barra:** fija, opaca, con línea inferior de 1 px. Logo en disco y nombre a la izquierda; cinco enlaces y botón a la derecha. El enlace de la sección actual y el que tiene el puntero encima se subrayan, separados 0.4em. Escala con la unidad de portada; su texto no baja de 15 px.
- **Teléfono:** barra de 4rem con nombre corto, la palabra «Menú» y el botón con texto corto siempre visible. El menú baja opaco a todo el ancho, con filas de 48 px. El nombre corto desaparece por debajo de 22.5rem.
- **Pie:** piedra, línea superior de 1 px (sin ella en páginas interiores), lema en piedra 300 y enlaces crema subrayados.
- **Páginas interiores:** suelo crema, ruta «Inicio / página» en nota y título con tamaño de afirmación.

### Pasos numerados
Número serif de 2.5rem en musgo, columna de 3.5rem, título y párrafo a la derecha, línea superior. La numeración se usa porque los pasos tienen orden.

### Preguntas
Desplegable nativo. Pregunta en serif a la izquierda y signo más trazado de 18 px (1.5 de trazo) a la derecha, que gira 45 grados en 0.3s al abrir. Alto mínimo de 4rem, línea entre preguntas.

### Entrada de portada
La penumbra se retira en 0.9s. Las palabras suben 0.35em con opacidad en 0.7s, con 80 ms entre una y otra desde los 200 ms. Después entran lugar (0.6s), bajada (0.7s) y acciones (0.8s). Curva única: `cubic-bezier(0.16, 1, 0.3, 1)`. Las animaciones solo usan `transform` y `opacity`; las transiciones de los botones, color.

## Do's and Don'ts

### Do:
- **Do:** asigna un suelo (piedra, crema o arena) a cada bloque nuevo y deja que sus colores se hereden.
- **Do:** usa arcilla quemada (#8C4023) para enlaces sobre arena; la arcilla base no llega a 4,5 ahí.
- **Do:** pon texto y botones sobre zona oscura de la foto, o añade velo.
- **Do:** separa listas con líneas de 1 px y espacio; la tarjeta queda para montar sobre la foto.
- **Do:** deja las advertencias de salud en cuerpo o más grande, en línea propia.
- **Do:** mantén el foco de 3 px separado 3 px en el color del suelo y 44 px como mínimo en todo destino de toque.
- **Do:** usa la curva del sistema y deja todo visible con movimiento reducido o sin JavaScript.
- **Do:** muestra el logo en sus colores sobre el disco crema, también sobre la barra.

### Don't:
- **Don't:** uses arcilla como adorno, fondo de sección, número o icono.
- **Don't:** uses negro puro ni blanco puro como valores de interfaz.
- **Don't:** pongas sombra de caja a tarjetas, botones o barra.
- **Don't:** añadas una tercera familia ni otro peso de la serif.
- **Don't:** centres texto fuera de la portada y del gancho de la tarjeta.
- **Don't:** vuelvas translúcida la barra: al bajar se leen títulos y botones por debajo.
- **Don't:** uses foto de descanso de spa, postal de turismo ni blanco de clínica, ni imaginería psicodélica o exótica de la medicina nativa.
- **Don't:** alteres el logo.
