// #9: carrusel «Es derecho humano» (título de la lista de la clienta del 16-dic-2026)
const { test, expect } = require("@playwright/test");

const carrusel = (page) => page.getByRole("region", { name: "Normas que respaldan el derecho a la salud" });
// posiciones (desde 0) de las citas que se ven
const actual = (page) => carrusel(page).locator("figure").evaluateAll((fs) => fs.flatMap((f, i) => (f.checkVisibility({ visibilityProperty: true }) ? [i] : [])));
const soltarFoco = (page) => page.evaluate(() => document.activeElement.blur());

test.beforeEach(async ({ page }) => {
  await page.clock.install();
  await page.setViewportSize({ width: 360, height: 740 });
});

// #13: las 3 de la ONU y después las 4 aprobadas en #12, letra por letra, y ninguna otra
const CITAS = [
  ["«Los Estados Partes en el presente Pacto reconocen el derecho de toda persona al disfrute del más alto nivel posible de salud física y mental.»", "Artículo 12, Pacto Internacional de Derechos Económicos, Sociales y Culturales, ONU"],
  ["«Toda persona tiene derecho a la libertad de pensamiento, de conciencia y de religión; este derecho incluye la libertad de cambiar de religión o de creencia, así como la libertad de manifestar su religión o su creencia, individual y colectivamente, tanto en público como en privado, por la enseñanza, la práctica, el culto y la observancia.»", "Artículo 18, Declaración Universal de los Derechos Humanos, ONU"],
  ["«Todo individuo tiene derecho a la libertad de opinión y de expresión; este derecho incluye el de no ser molestado a causa de sus opiniones, el de investigar y recibir informaciones y opiniones, y el de difundirlas, sin limitación de fronteras, por cualquier medio de expresión.»", "Artículo 19, Declaración Universal de los Derechos Humanos, ONU"],
  ["«La salud es un derecho social fundamental, obligación del Estado, que lo garantizará como parte del derecho a la vida.»", "Artículo 83, Constitución de la República Bolivariana de Venezuela"],
  ["«Los pueblos indígenas tienen derecho a una salud integral que considere sus prácticas y culturas. El Estado reconocerá su medicina tradicional y las terapias complementarias, con sujeción a principios bioéticos.»", "Artículo 122, Constitución de la República Bolivariana de Venezuela"],
  ["«Los pueblos y comunidades indígenas tienen derecho al uso de su medicina tradicional y de sus prácticas terapéuticas para la protección, el fomento, la prevención y la restitución de su salud integral.»", "Artículo 111, Ley Orgánica de Pueblos y Comunidades Indígenas, Venezuela"],
  ["«La defensa de la diversidad cultural es un imperativo ético, inseparable del respeto de la dignidad de la persona humana. Ella supone el compromiso de respetar los derechos humanos y las libertades fundamentales, en particular los derechos de las personas que pertenecen a minorías y los de los pueblos indígenas.»", "Artículo 4, Declaración Universal de la UNESCO sobre la Diversidad Cultural"],
];

test("el título es «Es derecho humano» y lleva las 7 citas aprobadas, cada una con su pie", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#derechos").getByRole("heading", { level: 2 })).toHaveText("Es derecho humano");
  await expect(carrusel(page).locator("blockquote")).toHaveText(CITAS.map(([texto]) => texto));
  await expect(carrusel(page).locator("figcaption")).toHaveText(CITAS.map(([, pie]) => pie));
});

test("a 360 px se ve una sola cita y avanza sola pasado el intervalo", async ({ page }) => {
  await page.goto("/");
  await expect.poll(() => actual(page)).toEqual([0]);
  await page.clock.runFor(9500);
  await expect.poll(() => actual(page)).toEqual([1]);
  await expect(carrusel(page).locator(".articulos")).toHaveAttribute("aria-live", "off");
});

test("siguiente y anterior cambian la cita y el cambio se anuncia con aria-live cortés", async ({ page }) => {
  await page.goto("/");
  await carrusel(page).getByRole("button", { name: "Cita siguiente" }).click();
  await expect.poll(() => actual(page)).toEqual([1]);
  await carrusel(page).getByRole("button", { name: "Cita anterior" }).click();
  await carrusel(page).getByRole("button", { name: "Cita anterior" }).click();
  await expect.poll(() => actual(page)).toEqual([6]);
  await expect(carrusel(page).locator(".articulos")).toHaveAttribute("aria-live", "polite");
});

test("con el foco dentro no avanza solo, y las flechas del teclado navegan", async ({ page }) => {
  await page.goto("/");
  await carrusel(page).locator(".articulos").focus();
  await page.clock.runFor(9500);
  await expect.poll(() => actual(page)).toEqual([0]);
  await page.keyboard.press("ArrowRight");
  await expect.poll(() => actual(page)).toEqual([1]);
  await page.keyboard.press("ArrowLeft");
  await expect.poll(() => actual(page)).toEqual([0]);
});

test("con el puntero encima no avanza solo", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await carrusel(page).locator("blockquote").first().hover();
  await page.clock.runFor(9500);
  await expect.poll(() => actual(page)).toEqual([0]);
});

test("el botón de pausa lo detiene y lo reanuda", async ({ page }) => {
  await page.goto("/");
  const pausa = carrusel(page).getByRole("button", { name: "Pausar" });
  await pausa.click();
  await page.mouse.move(0, 0);
  await soltarFoco(page);
  await page.clock.runFor(9500);
  await expect.poll(() => actual(page)).toEqual([0]);
  await carrusel(page).getByRole("button", { name: "Reanudar" }).click();
  await page.mouse.move(0, 0);
  await soltarFoco(page);
  await page.clock.runFor(9500);
  await expect.poll(() => actual(page)).toEqual([1]);
});

test("con movimiento reducido no avanza solo", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.clock.runFor(9500);
  await expect.poll(() => actual(page)).toEqual([0]);
  await expect(carrusel(page).getByRole("button", { name: "Pausar" })).toHaveCount(0);
});

test("un deslizamiento horizontal cambia la cita", async ({ page }) => {
  await page.goto("/");
  const cita = await carrusel(page).locator(".articulos").boundingBox();
  const y = cita.y + cita.height / 2;
  // un dedo: pointerType touch, como en un teléfono
  await carrusel(page).locator(".articulos").evaluate((el, { x0, x1, y }) => {
    const ev = (tipo, x) => el.dispatchEvent(new PointerEvent(tipo, { bubbles: true, pointerType: "touch", clientX: x, clientY: y, isPrimary: true }));
    ev("pointerdown", x0);
    ev("pointerup", x1);
  }, { x0: cita.x + cita.width - 20, x1: cita.x + 20, y });
  await expect.poll(() => actual(page)).toEqual([1]);
});

test.describe("sin JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("las 7 citas se ven en su lugar", async ({ page }) => {
    await page.goto("/");
    await expect.poll(() => actual(page)).toEqual([0, 1, 2, 3, 4, 5, 6]);
  });
});
