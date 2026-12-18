// #5: Cómo iniciar como línea de tiempo de 4 pasos, con los títulos y textos de la lista de la clienta del 16-dic-2026
const { test, expect } = require("@playwright/test");

const PASOS = [
  ["Consulta y valoración", "Entrevista presencial u online. Queremos conocerte, platicamos de tu propósito, búsquedas, antecedentes médicos, si consumes medicación y dosis. Te explicamos cada medicina, el proceso, las indicaciones previas. Analizamos tu caso e indicamos qué sigue."],
  ["Presentación del Programa", "Recibes el plan por escrito, con cronograma y presupuesto, para agendar tu fecha."],
  ["Programa en la Vivencia", "Estadía, tratamientos, alimentación, ejercicio en la naturaleza, arteterapia y acompañamiento psicológico, según tu plan."],
  ["Acompañamiento de integración posterior", "Hacemos seguimiento a cada caso cuando vuelve a casa."],
];

const pasos = (page) => page.locator("#iniciar").getByRole("listitem");
// escala del trazo lleno entre el paso 3 y el 4, el último en llenarse, tal como se pinta: escala en un solo eje y el otro queda en 1
const llenado = (page) => page.locator("#iniciar .tramo").last().evaluate((t) => {
  const m = getComputedStyle(t, "::after").transform;
  if (m === "none") return 1;
  const [a, b, c, d] = m.slice(7, -1).split(",").map(Number);
  return Math.min(Math.hypot(a, b), Math.hypot(c, d));
});

test("los textos de los 4 pasos son los del brief", async ({ page }) => {
  await page.goto("/");
  for (const [i, [titulo, texto]] of PASOS.entries()) {
    await expect(pasos(page).nth(i).getByRole("heading", { level: 3 })).toHaveText(titulo);
    await expect(pasos(page).nth(i).locator("p")).toHaveText(texto);
  }
  await expect(page.getByText("Las medicinas ancestrales son una opción dentro de él")).toHaveCount(0);
  await expect(page.locator("#iniciar").getByText("también para quien no se atendió con nosotros")).toHaveCount(0);
});

test("el botón lleva todo el llamado, «Solicitar una valoración por WhatsApp», sin nota al lado", async ({ page }) => {
  await page.goto("/");
  const acciones = page.locator("#iniciar .acciones");
  await expect(acciones).toHaveText("Solicitar una valoración por WhatsApp");
  await expect(acciones.getByRole("link")).toHaveText("Solicitar una valoración por WhatsApp");
});

test("a 1280 px los pasos van en fila y a 360 px en columna", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  let cajas = await Promise.all([0, 1, 2, 3].map((i) => pasos(page).nth(i).boundingBox()));
  for (let i = 1; i < 4; i++) {
    expect(Math.abs(cajas[i].y - cajas[0].y)).toBeLessThan(2);
    expect(cajas[i].x).toBeGreaterThan(cajas[i - 1].x + cajas[i - 1].width - 1);
  }
  await page.setViewportSize({ width: 360, height: 740 });
  cajas = await Promise.all([0, 1, 2, 3].map((i) => pasos(page).nth(i).boundingBox()));
  for (let i = 1; i < 4; i++) {
    expect(Math.abs(cajas[i].x - cajas[0].x)).toBeLessThan(2);
    expect(cajas[i].y).toBeGreaterThan(cajas[i - 1].y + cajas[i - 1].height - 1);
  }
});

// sube la página hasta que el borde (top o bottom) de la línea quede a esa fracción de la pantalla
const llevarLinea = (page, borde, fraccion) => page.locator("#iniciar ol").evaluate((ol, [borde, fraccion]) => {
  scrollBy({ top: ol.getBoundingClientRect()[borde] - innerHeight * fraccion, behavior: "instant" });
}, [borde, fraccion]);

test("en fila, el trazo empieza vacío y está lleno mientras los números siguen a la vista", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto("/");
  await expect.poll(() => llenado(page)).toBeLessThan(0.01);
  await llevarLinea(page, "top", 0.2);
  await expect.poll(() => llenado(page)).toBeGreaterThan(0.99);
  for (const n of await page.locator("#iniciar .linea-num").all()) await expect(n).toBeInViewport({ ratio: 1 });
});

test("en columna, el trazo está lleno cuando el último paso llega a la parte alta de la pantalla", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/");
  await expect.poll(() => llenado(page)).toBeLessThan(0.01);
  await llevarLinea(page, "bottom", 0.55);
  await expect.poll(() => llenado(page)).toBeGreaterThan(0.99);
  await expect(page.locator("#iniciar .linea-num").last()).toBeInViewport({ ratio: 1 });
});

test("con movimiento reducido el trazo está lleno y quieto", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(await llenado(page)).toBeGreaterThan(0.99);
});

test.describe("sin JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("el trazo se ve lleno", async ({ page }) => {
    await page.goto("/");
    expect(await llenado(page)).toBeGreaterThan(0.99);
  });
});

test("con Tab el foco recorre los pasos 1 a 4 y resalta el que lo tiene", async ({ page }) => {
  await page.goto("/");
  await page.locator("#iniciar h2").scrollIntoViewIfNeeded();
  await page.getByRole("link", { name: "Cómo iniciar" }).focus();
  const resaltado = (i) => pasos(page).nth(i).evaluate((li) => getComputedStyle(li, "::before").opacity);
  for (let i = 0; i < 4; i++) {
    await page.keyboard.press("Tab");
    await expect(pasos(page).nth(i)).toBeFocused();
    await expect.poll(() => resaltado(i)).toBe("1");
  }
});
