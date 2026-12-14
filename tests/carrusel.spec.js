// #9: carrusel «Es un derecho humano»
const { test, expect } = require("@playwright/test");

const carrusel = (page) => page.getByRole("region", { name: "Normas que respaldan el derecho a la salud" });
// posiciones (0, 1, 2) de las citas que se ven
const actual = (page) => carrusel(page).locator("figure").evaluateAll((fs) => fs.flatMap((f, i) => (f.checkVisibility({ visibilityProperty: true }) ? [i] : [])));
const soltarFoco = (page) => page.evaluate(() => document.activeElement.blur());

test.beforeEach(async ({ page }) => {
  await page.clock.install();
  await page.setViewportSize({ width: 360, height: 740 });
});

test("el título es «Es un derecho humano» y lleva las 3 citas de la ONU con su pie", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#derechos").getByRole("heading", { level: 2 })).toHaveText("Es un derecho humano");
  await expect(carrusel(page).locator("figcaption")).toHaveText([
    "Artículo 12, Pacto Internacional de Derechos Económicos, Sociales y Culturales, ONU",
    "Artículo 18, Declaración Universal de los Derechos Humanos, ONU",
    "Artículo 19, Declaración Universal de los Derechos Humanos, ONU",
  ]);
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
  await expect.poll(() => actual(page)).toEqual([2]);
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
  test("las 3 citas se ven en su lugar", async ({ page }) => {
    await page.goto("/");
    await expect.poll(() => actual(page)).toEqual([0, 1, 2]);
  });
});
