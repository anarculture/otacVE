// textos literales del brief de la clienta (5-dic-2026) y orden de secciones de la spec #1
const { test, expect } = require("@playwright/test");

const wa = (texto) => "https://wa.me/584143257267?text=" + encodeURIComponent(texto);
const VALORACION = "https://wa.me/584143257267?text=Hola%2C%20quiero%20solicitar%20una%20valoraci%C3%B3n%20en%20el%20Centro%20OTAC.";

test.beforeEach(async ({ page }) => { await page.goto("/"); });

// #14 y #10: el orden de la spec, leído por los títulos de cada sección
test("las secciones siguen el orden de la spec", async ({ page }) => {
  await expect(page.locator("main h2")).toHaveText([
    "Centro de Sanación y Rehabilitación Holística",
    "Cómo iniciar",
    "PISBI",
    "Los PISBI más populares",
    "Medicinas ancestrales",
    "Lo que revisamos antes de indicar un tratamiento",
    "Es un derecho humano",
    "El entorno también forma parte del programa.",
    "Quién te atiende",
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
  await expect(s.getByText("Programas Integrales de Salud y Bienestar", { exact: true })).toBeVisible();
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

// #6
const PISBI = [
  ["Insomnio", "Superación de la dependencia a pastillas para dormir y el síndrome de abstinencia y reeducar el cuerpo para dormir de noche."],
  ["Rehabilitación de adicciones", "Alcoholismo, tusi, cocaína, ketamina, heroína, crack, metanfetamina, codeína, fármacos opioides en general y otras sustancias."],
  ["Prevención del suicidio", "Recupera el sentido de vida."],
  ["Salud articular", "Artritis, artrosis y dolor crónico."],
  ["Problemas de fertilidad", "Para quienes desean concebir y no lo han logrado."],
  ["Depresión crónica y agorafobia", "Abordaje profundo para recuperar el bienestar emocional y cambio de hábitos."],
  ["Crecimiento personal", "Impulso para la evolución consciente y el desarrollo espiritual."],
  ["Acompañamiento emocional", "Para casos de integración, también para quien no se atendió con nosotros."],
];

test("Los PISBI más populares: 8 tarjetas que abren WhatsApp en otra pestaña nombrando el PISBI", async ({ page }) => {
  const s = page.locator("#populares");
  const tarjetas = s.getByRole("listitem");
  await expect(tarjetas).toHaveCount(PISBI.length);
  for (const [i, [nombre, texto]] of PISBI.entries()) {
    const t = tarjetas.nth(i);
    await expect(t.getByRole("heading", { level: 3 })).toHaveText(nombre);
    await expect(t.getByText(texto, { exact: true })).toBeVisible();
    const enlace = t.getByRole("link", { name: nombre });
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

// #7
test("Medicinas es un mosaico de 5 teselas que abren WhatsApp, sin título ni texto visibles", async ({ page }) => {
  const s = page.locator("#medicinas");
  const teselas = s.getByRole("link");
  await expect(teselas).toHaveText(["Yagé", "Otac", "Kambó", "Rapé", "Yopo"]);
  for (const nombre of ["Yagé", "Otac", "Kambó", "Rapé", "Yopo"]) {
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

// #8
test("Seguridad muestra los 3 textos de la clienta, el aviso de medicación y el 911", async ({ page }) => {
  const s = page.locator("#seguridad");
  await expect(s.getByRole("listitem")).toHaveText([
    "Ninguna medicina se administra sin valoración previa.",
    "Ninguna se comparte con propósito recreacional. Sin excepción.",
    "La medicina tradicional tiene efectos reales, por eso nos dedicamos durante todo tu proceso.",
  ]);
  await expect(s.getByText("No suspendas ningún medicamento por tu cuenta.")).toBeVisible();
  await expect(s.getByRole("link", { name: "911" })).toHaveAttribute("href", "tel:911");
  await expect(page.getByText("No prometemos resultados")).toHaveCount(0);
});

test("Preguntas frecuentes: respuestas nuevas y dos preguntas más que abren y cierran", async ({ page }) => {
  const s = page.locator("#preguntas");
  const respuestas = {
    "¿Qué ocurre en la valoración?": "Conversamos sobre tu condición física, emocional, mental y energética, tus búsquedas y tus dudas.",
    "¿Puedo tener un programa sin medicinas?": "Sí, tenemos programas sin medicinas. A consultar según el caso.",
    "¿Cuánto cuesta un programa?": "Depende de tu plan. El presupuesto va en el plan por escrito, que recibes antes de agendar tu fecha. Solo presupuestamos después de la entrevista de valoración: si bien son programas establecidos, cada caso es único y se atiende de forma personalizada.",
    "¿Es una religión?": "No. No propiciamos la religiosidad de las medicinas, tampoco hay gurús ni dogmas.",
    "¿Hay que internarse para recibir los tratamientos?": "No necesariamente. Hay casos que pueden atenderse en otros lugares siempre que la persona y el espacio cuenten con las condiciones adecuadas. Asimismo, hay PISBI que son estrictamente con internación, como Insomnio, Rehabilitación y Depresión.",
    "¿Todas las medicinas se dan de forma individual?": "No. El Yagé y el Yopo solo se dan en grupos de 10 personas en adelante.",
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

// #10
test("El entorno lleva los 6 ítems en orden, con títulos en negrita, y conserva sus fotos", async ({ page }) => {
  const s = page.locator("#entorno");
  await expect(s.getByRole("listitem")).toHaveText([
    "Cómodas habitaciones privadas o compartidas.",
    "Todas las comidas, con opción vegana, vegetariana o sin gluten.",
    "Contacto con la tierra: conoce el huerto orgánico, sin pesticidas ni fertilizantes químicos.",
    "Recorridos ecoculturales: conoce los petroglifos de Montalbán, los pozos y los paisajes, artesanía y gastronomía local.",
    "Arteterapia: clases 1:1 de pintura, escritura, cerámica, teatro, música.",
    "Terapias complementarias: meditación, yoga, fisioterapia, chi kung, masajes, baños de arcilla, círculos de palabra.",
  ]);
  await expect(s.locator("strong")).toHaveText(["Contacto con la tierra", "Recorridos ecoculturales", "Arteterapia", "Terapias complementarias"]);
  for (const b of await s.locator("strong").all()) expect(Number(await b.evaluate((e) => getComputedStyle(e).fontWeight))).toBeGreaterThanOrEqual(600);
  await expect(s.getByRole("img", { name: "Tres personas de espaldas miran el valle desde un sendero de montaña" })).toHaveCount(1);
  await expect(s.getByRole("img", { name: /Cosecha del huerto/ })).toHaveCount(1);
});

// #11
test("Forma parte del equipo: profesionales con el texto nuevo y voluntariado igual", async ({ page }) => {
  const s = page.locator("#forma-parte");
  await expect(s.getByRole("heading", { level: 3 })).toHaveText(["Médicos, psicólogos, terapeutas, abogados", "Voluntariado"]);
  await expect(s.getByText("Si eres profesional de la salud, médico tradicional, terapeuta, abogado y practicas o te interesa aprender más sobre las medicinas nativas americanas, te invitamos a formar parte del equipo.", { exact: true })).toBeVisible();
  await expect(s.getByRole("link", { name: "Postularme como profesional de la salud" })).toHaveAttribute("href", "medicos.html");
  await expect(s.getByText("Si quieres aportar tu tiempo y tus conocimientos, hay espacio para ti.", { exact: true })).toBeVisible();
  await expect(s.getByRole("link", { name: "Postularme como voluntario" })).toHaveAttribute("href", "voluntariado.html");
});

test("el cierre lleva el texto nuevo, la dirección nueva, teléfonos, correo e íconos de redes", async ({ page }) => {
  const s = page.locator("#contacto");
  await expect(s.getByText("Escríbenos por WhatsApp para agendar tu valoración presencial u online. Un ambiente de confianza, privado y sin juicios.", { exact: true })).toBeVisible();
  await expect(s.getByRole("link", { name: "Solicitar una valoración" })).toHaveAttribute("href", VALORACION);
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
