// textos literales del brief de la clienta (5-dic-2026), con los cambios de su lista del 16-dic-2026, y orden de secciones de la spec #1
const { test, expect } = require("@playwright/test");

const wa = (texto) => "https://wa.me/584143257267?text=" + encodeURIComponent(texto);
const VALORACION = "https://wa.me/584143257267?text=Hola%2C%20quiero%20solicitar%20una%20valoraci%C3%B3n%20en%20el%20Centro%20OTAC.";

test.beforeEach(async ({ page }) => { await page.goto("/"); });

// #14 y #10: el orden de la spec, leído por los títulos de cada sección; la lista del 16-dic cambia tres títulos y suma Testimonios
test("las secciones siguen el orden de la spec", async ({ page }) => {
  await expect(page.locator("main h2")).toHaveText([
    "Centro de Sanación y Rehabilitación Holística",
    "Cómo iniciar",
    "PISBI",
    "Los PISBI más populares",
    "Medicinas ancestrales",
    "Lo que revisamos antes de indicar un tratamiento",
    "Es derecho humano",
    "El entorno también forma parte del programa.",
    "Valmore Gabriel Ordosgoite Hernández",
    "Testimonios",
    "Preguntas frecuentes",
    "Forma parte del equipo",
    "Empieza por una valoración.",
  ]);
});

// pedido del 14-dic-2026: ningún texto del sitio dice «posada», tampoco los que solo oye un lector de pantalla
test("ninguna página del sitio dice «posada»", async ({ page }) => {
  for (const ruta of ["/", "/medicos.html", "/voluntariado.html", "/privacidad.html", "/404.html"]) {
    await page.goto(ruta);
    const textos = await page.evaluate(() => [
      document.documentElement.textContent,
      ...[...document.querySelectorAll("[alt], [aria-label], [title], [placeholder], meta[content]")]
        .flatMap((e) => ["alt", "aria-label", "title", "placeholder", "content"].map((a) => e.getAttribute(a))),
    ].join("\n"));
    expect(textos, ruta).not.toMatch(/posada/i);
  }
});

// #4
test("El centro lleva el título y los dos párrafos de la clienta", async ({ page }) => {
  const centro = page.locator("#centro");
  await expect(centro.getByRole("heading", { level: 2 })).toHaveText("Centro de Sanación y Rehabilitación Holística");
  await expect(centro.locator("p")).toHaveText([
    "Somos un espacio seguro y educativo, un punto de convergencia y desintoxicación donde se aprende sobre este método natural para cuidar tu salud y crecimiento personal. Trascendemos los paradigmas que nos definen, sin dogmas ni estigmas, para que cada persona encuentre su propio equilibrio y construya una vida auténtica, saludable, creativa y exitosa.",
    "Creamos los Programas Integrales de Salud y Bienestar (PISBI) basados en medicinas naturales de nuestro continente América (Abya Yala).",
  ]);
  await expect(page.getByText("Nos reconocemos como enlace")).toHaveCount(0);
});

// #6
test("PISBI lleva título, subtítulo, texto y los 10 componentes", async ({ page }) => {
  const s = page.locator("#programas");
  await expect(s.getByRole("heading", { level: 2 })).toHaveText("PISBI");
  await expect(s.getByText("Programa Integral de Salud y Bienestar", { exact: true })).toBeVisible();
  await expect(s.getByText("En los PISBI y Retiros de crecimiento personal trabajamos contigo en una desintoxicación profunda (cuerpo físico-psiquis-emoción) con el objetivo de aclarar la mente, alineando el enfoque al tomar decisiones acertadas y mejorar el amor propio, tu relación contigo y con el entorno familiar, laboral y la vida en general.", { exact: true })).toBeVisible();
  await expect(s.getByText("Estos Programas integran los beneficios de:", { exact: true })).toBeVisible();
  await expect(s.getByRole("listitem")).toHaveText([
    "Tratamientos desintoxicantes y regenerativos con medicinas ancestrales nativas americanas.",
    "Plan de alimentación saludable acorde a los tratamientos, con todas las comidas y bebidas.",
    "Plan diario de ejercicio físico mediante diversas técnicas en paseos a zonas naturales.",
    "Estancia en cómodas habitaciones privadas y compartidas.",
    "Terapia ocupacional, interacción local y mindfulness.",
    "Arteterapia (pintura, escritura, música, cerámica).",
    "Sesiones diarias de coaching y acompañamiento.",
    "Terapia de convivencia y atención individual.",
    "Acompañamiento de integración posterior.",
    "Terapias holísticas complementarias.",
  ]);
  for (const viejo of ["Salud emocional", "Salud física", "Dependencias"]) {
    await expect(page.getByRole("heading", { name: viejo, exact: true })).toHaveCount(0);
  }
});

// #6, con los textos y el noveno PISBI de la lista del 16-dic
const PISBI = [
  ["Insomnio", "Superación de la dependencia a pastillas para dormir, el síndrome de abstinencia y reeducar el cuerpo para dormir de noche."],
  ["Rehabilitación de adicciones", "Alcoholismo, cigarro, tusi, cocaína, ketamina, heroína, crack, metanfetamina, codeína, fármacos opioides en general y otras sustancias."],
  ["Prevención del suicidio", "El proceso consiste en una redención catártica profunda, parar sensación de desesperanza, agotamiento extremo, vacío, aislamiento y detener un dolor emocional insoportable que siente que ya no puede manejar."],
  ["Salud articular", "La terapia tiene efecto desinflamatorio, analgésico y aporta mayor flexibilidad y movilidad y resistencia a las articulaciones a corto y largo plazo. Trabaja la frustración, duelo y autoexigencia."],
  ["Problemas de fertilidad", "Para quienes desean concebir y no lo han logrado."],
  ["Depresión crónica y agorafobia", "Sacar la presión acumulada de la hipervigilancia, la autoexigencia, la tristeza, la culpa estancada y la tensión física crónica. En lugar de luchar contra lo que siente, el proceso consiste en darle salida a emociones reprimidas y reentrenar la respuesta de alerta del cuerpo, canalizándola de forma saludable."],
  ["Crecimiento personal", "Impulso para la evolución consciente y el desarrollo espiritual."],
  ["Acompañamiento emocional", "Para casos de integración de procesos medicinales. Válido también para quien no se atendió con nosotros."],
  ["Burnout, Ansiedad, ataques de pánico y estrés", "Regulación hormonal, del sistema nervioso y desintoxicación profunda, canalizando hacia el descanso real, el amor propio y el establecimiento de límites saludables."],
];

test("Los PISBI más populares: 9 tarjetas que abren WhatsApp en otra pestaña nombrando el PISBI", async ({ page }) => {
  await expect(page.locator("#populares").getByRole("listitem")).toHaveCount(9);
  const s = page.locator("#populares");
  const tarjetas = s.getByRole("listitem");
  await expect(tarjetas).toHaveCount(PISBI.length);
  for (const [i, [nombre, texto]] of PISBI.entries()) {
    const t = tarjetas.nth(i);
    await expect(t.getByRole("heading", { level: 3 })).toHaveText(nombre);
    await expect(t.getByText(texto, { exact: true })).toBeVisible();
    const enlace = t.getByRole("link", { name: nombre, exact: true });
    await expect(enlace).toHaveAttribute("href", wa("Quiero saber más sobre el PISBI de " + nombre));
    await expect(enlace).toHaveAttribute("target", "_blank");
    await expect(enlace).toHaveAttribute("rel", "noopener");
  }
});

test("toda la tarjeta PISBI es destino de toque y muestra el foco", async ({ page }) => {
  const tarjeta = page.locator("#populares").getByRole("listitem").first();
  await page.locator("#populares").getByRole("link", { name: "Insomnio" }).focus();
  await tarjeta.scrollIntoViewIfNeeded();
  const caja = await tarjeta.boundingBox();
  expect(caja.height).toBeGreaterThanOrEqual(44);
  // el enlace se extiende a toda la tarjeta: un clic en su esquina inferior cae sobre él
  const debajo = await page.evaluate(({ x, y }) => document.elementFromPoint(x, y).closest("a")?.textContent, { x: caja.x + caja.width - 8, y: caja.y + caja.height - 8 });
  expect(debajo).toBe("Insomnio");
  expect(await tarjeta.evaluate((t) => getComputedStyle(t).outlineStyle)).toBe("solid");
});

// #7, con los nombres de la lista del 16-dic: «Otac (bufo)» y «Ñuá (Yopo)»
test("Medicinas es un mosaico de 5 teselas que abren WhatsApp, sin título ni texto visibles", async ({ page }) => {
  const s = page.locator("#medicinas");
  const teselas = s.getByRole("link");
  await expect(teselas).toHaveText(["Yagé", "Otac (bufo)", "Kambó", "Rapé", "Ñuá (Yopo)"]);
  for (const nombre of ["Yagé", "Otac (bufo)", "Kambó", "Rapé", "Ñuá (Yopo)"]) {
    const t = s.getByRole("link", { name: nombre, exact: true });
    await expect(t).toHaveAttribute("href", wa("Quiero saber más sobre " + nombre));
    await expect(t).toHaveAttribute("target", "_blank");
    await expect(t).toHaveAttribute("rel", "noopener");
    expect((await t.boundingBox()).height).toBeGreaterThanOrEqual(44);
  }
  const titulo = s.getByRole("heading", { name: "Medicinas ancestrales" });
  await expect(titulo).toHaveCount(1);
  expect((await titulo.boundingBox()).width).toBeLessThanOrEqual(1);
  await expect(s.locator("p")).toHaveCount(0);
  await expect(page.getByText("Incilius alvarius")).toHaveCount(0);
  await expect(page.getByText("Ayahuasca")).toHaveCount(0);
});

// #8, con los tres compromisos que suma la lista del 16-dic; el aviso de medicación se quitó por decisión del dueño del proyecto (18-dic-2026)
test("Seguridad muestra los 6 textos de la clienta y el 911, sin aviso de medicación", async ({ page }) => {
  const s = page.locator("#seguridad");
  await expect(s.getByRole("listitem")).toHaveText([
    "Ninguna medicina se administra sin valoración previa.",
    "Ninguna se comparte con propósito recreacional. Sin excepción.",
    "La persona ideal es la que está ya lista para hacer los cambios en su vida que requiere.",
    "Sólo trabajamos con personas voluntariamente disponibles. No internamos por énfasis o autorización familiar sin la decisión del paciente.",
    "Respetamos fielmente el derecho al consentimiento informado.",
    "La medicina tradicional tiene efectos reales, por eso nos dedicamos a ti durante todo el proceso.",
  ]);
  await expect(page.getByText("No suspendas ningún medicamento")).toHaveCount(0);
  await expect(page.getByText("Nuestros programas no sustituyen")).toHaveCount(0);
  await expect(s.getByRole("link", { name: "911" })).toHaveAttribute("href", "tel:911");
  await expect(page.getByText("No prometemos resultados")).toHaveCount(0);
});

// lista del 16-dic: respuestas nuevas, «¿Cuánto vale un programa?» y la pregunta de las terapias preventivas
test("Preguntas frecuentes: las 7 preguntas llevan su respuesta y abren y cierran", async ({ page }) => {
  const s = page.locator("#preguntas");
  const respuestas = {
    "¿Qué ocurre en la valoración?": "Conversamos sobre tu condición física, emocional y mental, tus búsquedas y expectativas. Te explicamos cómo es el proceso terapéutico y respondemos todas tus dudas.",
    "¿Puedo tener un programa sin medicinas?": "Sí, tenemos programas sin medicinas. A consultar según el caso.",
    "¿Cuánto vale un programa?": "Depende de tu plan. El presupuesto va en el plan por escrito, que recibes antes de agendar tu fecha. Solo presupuestamos después de la entrevista de valoración: si bien son programas establecidos, cada caso es único y se atiende de forma personalizada.",
    "¿Es una religión?": "No. No propiciamos la religiosidad de las medicinas, tampoco hay gurús ni dogmas. Nuestro enfoque general se fundamenta en el rescate de la sabiduría ancestral americana y el respeto hacia las culturas originarias, la biodiversidad y elementos naturales.",
    "¿Hay que internarse para recibir los tratamientos?": "No necesariamente. Hay casos que pueden atenderse en otros lugares siempre que la persona y el espacio cuenten con las condiciones adecuadas. Asimismo, hay PISBI que son estrictamente con internación, como Insomnio, Rehabilitación y Depresión.",
    "¿Todas las medicinas se dan de forma individual?": "No. Hay terapias que pueden ser grupales.",
    "¿Las terapias son preventivas?": "Sí, las terapias tienen efecto preventivo, paliativo y curativo.",
  };
  await expect(s.locator("summary")).toHaveText(Object.keys(respuestas));
  for (const [pregunta, respuesta] of Object.entries(respuestas)) {
    const r = s.getByText(respuesta, { exact: true });
    await expect(r).toBeHidden();
    await s.getByText(pregunta).click();
    await expect(r).toBeVisible();
    await s.getByText(pregunta).click();
    await expect(r).toBeHidden();
  }
});

// #10, con «Cada PISBI incluye:» y los tres ítems que cambia la lista del 16-dic; la foto del valle se quitó por decisión del dueño del proyecto (18-dic-2026)
test("El entorno lleva los 6 ítems en orden, con títulos en negrita, y solo la foto de la cosecha", async ({ page }) => {
  const s = page.locator("#entorno");
  await expect(s.getByText("Cada PISBI incluye:", { exact: true })).toBeVisible();
  await expect(s.getByRole("listitem")).toHaveText([
    "Estancia en cómodas habitaciones privadas o compartidas.",
    "Todas las comidas y bebidas, con opción vegana, vegetariana o sin gluten.",
    "Contacto con la tierra: conoce el huerto orgánico, sin pesticidas ni fertilizantes químicos.",
    "Recorridos ecoculturales: conoce los petroglifos de Montalbán, los pozos y los paisajes, artesanía y gastronomía local.",
    "Arteterapia: clases 1:1 de pintura, escritura, cerámica, teatro, música.",
    "Terapias complementarias: masoterapia, meditación, yoga, fisioterapia, chi kung, carta astral, baños de arcilla, limpias energéticas, círculos de palabra.",
  ]);
  await expect(s.locator("strong")).toHaveText(["Estancia en cómodas habitaciones", "Todas las comidas y bebidas", "Contacto con la tierra", "Recorridos ecoculturales", "Arteterapia", "Terapias complementarias"]);
  for (const b of await s.locator("strong").all()) expect(Number(await b.evaluate((e) => getComputedStyle(e).fontWeight))).toBeGreaterThanOrEqual(600);
  await expect(s.getByRole("img")).toHaveCount(1);
  await expect(s.getByRole("img", { name: /Cosecha del huerto/ })).toHaveCount(1);
});

// lista del 16-dic: la sección queda solo con el nombre, hasta que llegue su imagen de fondo
test("Quién atiende lleva solo el nombre completo", async ({ page }) => {
  const s = page.locator("#equipo");
  await expect(s.getByRole("heading")).toHaveText(["Valmore Gabriel Ordosgoite Hernández"]);
  await expect(s.locator("p")).toHaveCount(0);
});

// lista del 16-dic: sección nueva, con el espacio de los videos reservado y sin nada que un lector de pantalla anuncie
test("Testimonios va entre quién atiende y las preguntas, con el espacio de los videos reservado", async ({ page }) => {
  const s = page.locator("#testimonios");
  await expect(s.getByRole("heading", { level: 2 })).toHaveText("Testimonios");
  await expect(s.locator("video, iframe")).toHaveCount(0);
  await expect(s.getByRole("listitem")).toHaveCount(0);
  for (const espacio of await s.locator(".video-espacio").all()) expect((await espacio.boundingBox()).height).toBeGreaterThan(100);
});

// #11, con los textos de la lista del 16-dic
test("Forma parte del equipo: texto general y dos paneles del mismo tamaño con fondos distintos", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  const s = page.locator("#forma-parte");
  await expect(s.getByText("Creemos en el poder de la comunidad, del gremio y de unir fuerzas para crear un impacto social positivo. Ya sea que quieras contribuir como voluntario o formar parte de nuestro equipo de médicos y terapeutas, tu energía y habilidades son bienvenidas. Juntos, podemos seguir creciendo, ayudando a más personas a reconectar con su esencia y a encontrar la armonía que merecen.", { exact: true })).toBeVisible();
  await expect(s.getByRole("heading", { level: 3 })).toHaveText(["Médicos, psicólogos, terapeutas, abogados", "Voluntariado"]);
  await expect(s.getByText("Si eres profesional de la salud, médico tradicional, terapeuta, abogado y practicas o te interesa aprender más sobre las medicinas nativas americanas como método seguro y efectivo para el cuidado de la salud, te invitamos a formar parte del equipo.", { exact: true })).toBeVisible();
  await expect(s.getByRole("link", { name: "Postularme como profesional", exact: true })).toHaveAttribute("href", "medicos.html");
  await expect(s.getByText("Si quieres contar tu historia, participar en un programa de intercambio o aportar tu tiempo, tus conocimientos, tu pasión y habilidades ¡hay espacio para ti! Ya sea ayudando en los encuentros culturales, apoyando en la logística o compartiendo tus conocimientos, tu contribución es invaluable.", { exact: true })).toBeVisible();
  await expect(s.getByRole("link", { name: "Postularme como voluntario" })).toHaveAttribute("href", "voluntariado.html");
  const [a, b] = await Promise.all((await s.locator(".panel").all()).map((p) => p.boundingBox()));
  expect(Math.abs(a.width - b.width)).toBeLessThan(1);
  expect(Math.abs(a.height - b.height)).toBeLessThan(1);
  const fondos = await s.locator(".panel").evaluateAll((ps) => ps.map((p) => getComputedStyle(p).backgroundColor));
  expect(fondos[0]).not.toBe(fondos[1]);
});

// lista del 16-dic: texto nuevo y el botón dice «Solicitar valoración», sin la nota «Por WhatsApp» al lado
test("el cierre lleva el texto nuevo, la dirección nueva, teléfonos, correo e íconos de redes", async ({ page }) => {
  const s = page.locator("#contacto");
  await expect(s.getByText("Escríbenos por WhatsApp para agendar tu valoración presencial u online. Brindamos un ambiente de confianza, privado y sin juicios para escucharte.", { exact: true })).toBeVisible();
  await expect(s.getByRole("link", { name: "Solicitar valoración", exact: true })).toHaveAttribute("href", VALORACION);
  await expect(s.getByText("Por WhatsApp", { exact: true })).toHaveCount(0);
  await expect(s.getByText("Aguirre, callejón El Caribe, municipio Montalbán, valles altos del estado Carabobo", { exact: true })).toBeVisible();
  await expect(page.getByText("Aguirre centro")).toHaveCount(0);
  await expect(s.getByRole("link", { name: "+58 414-3257267" })).toHaveAttribute("href", "tel:+584143257267");
  await expect(s.getByRole("link", { name: "+58 412-3537777" })).toHaveAttribute("href", "tel:+584123537777");
  await expect(s.getByRole("link", { name: "elparaisodelreconocer@gmail.com" })).toHaveAttribute("href", "mailto:elparaisodelreconocer@gmail.com");
  for (const [nombre, destino] of [["WhatsApp", /^https:\/\/wa\.me\/584143257267/], ["Instagram @CentroOtacVE", "https://www.instagram.com/centrootacve/"]]) {
    const red = s.getByRole("link", { name: nombre, exact: true });
    await expect(red).toHaveAttribute("href", destino);
    await expect(red.locator("svg")).toHaveCount(1);
    expect((await red.boundingBox()).height).toBeGreaterThanOrEqual(44);
  }
  await expect(s.getByText("Facebook: Centro Otac Venezuela")).toBeVisible();
});
