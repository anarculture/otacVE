// #3: portada a pantalla completa, barra transparente sobre ella y menú nuevo
const { test, expect } = require("@playwright/test");

const VALORACION = "https://wa.me/584143257267?text=Hola%2C%20quiero%20solicitar%20una%20valoraci%C3%B3n%20en%20el%20Centro%20OTAC.";

for (const [ancho, alto] of [[360, 740], [768, 1024], [1280, 800]]) {
  test(`a ${ancho}×${alto} la portada mide la pantalla y su texto y botones se ven sin bajar`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: alto });
    await page.goto("/");
    const portada = page.locator(".portada");
    const caja = await portada.boundingBox();
    expect(Math.abs(caja.height - alto)).toBeLessThanOrEqual(2);

    const titular = page.getByRole("heading", { level: 1, name: "No hace falta creer, solo sentir" });
    const bajada = portada.getByText("Centro de sanación con programas de salud individualizados con valoración inicial, tratamiento y seguimiento", { exact: true });
    const valorar = portada.getByRole("link", { name: "Solicitar una valoración" });
    const iniciar = portada.getByRole("link", { name: "Cómo iniciar" });
    for (const l of [titular, bajada, valorar, iniciar]) {
      await expect(l).toBeInViewport({ ratio: 1 });
    }
    await expect(valorar).toHaveAttribute("href", VALORACION);
    await expect(iniciar).toHaveAttribute("href", "#iniciar");
  });
}

test("el bloque de método ya no existe", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Primero se limpia el cuerpo")).toHaveCount(0);
  await expect(page.getByText("Cuerpo, emoción, energía y espíritu, en un solo plan.")).toHaveCount(0);
});

test("el menú lleva exactamente a El centro, PISBI, Medicinas, Preguntas y Contacto", async ({ page }) => {
  await page.goto("/");
  const enlaces = page.getByRole("navigation", { name: "Principal" }).getByRole("link");
  await expect(enlaces).toHaveText(["El centro", "PISBI", "Medicinas", "Preguntas", "Contacto"]);
  const destinos = await enlaces.evaluateAll((as) => as.map((a) => a.hash));
  for (const hash of destinos) await expect(page.locator(hash)).toHaveCount(1);
  await enlaces.filter({ hasText: "Medicinas" }).click();
  await expect(page).toHaveURL(/#medicinas$/);
  await expect(page.locator("#medicinas")).toBeInViewport();
});

// la barra pinta su fondo en una capa ::before: su opacidad es lo que el visitante ve
const fondoBarra = (page) => page.locator(".barra").evaluate((b) => getComputedStyle(b, "::before").opacity);

test("la barra es transparente sobre la portada y opaca después de pasarla", async ({ page }) => {
  await page.goto("/");
  await expect.poll(() => fondoBarra(page)).toBe("0");
  await page.mouse.wheel(0, 1600);
  await expect.poll(() => fondoBarra(page)).toBe("1");
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await expect.poll(() => fondoBarra(page)).toBe("0");
});

test("con movimiento reducido todo está visible y El centro no se monta sobre la portada", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.evaluate(() => scrollTo({ top: innerHeight / 2, behavior: "instant" }));
  const portada = await page.locator(".portada").boundingBox();
  const centro = await page.locator("#centro").boundingBox();
  expect(centro.y).toBeGreaterThanOrEqual(portada.y + portada.height - 1);
});

test.describe("sin JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("el titular y los dos botones se ven y la barra queda opaca", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1, name: "No hace falta creer, solo sentir" })).toBeVisible();
    await expect(page.locator(".portada").getByRole("link", { name: "Solicitar una valoración" })).toBeVisible();
    await expect(page.locator(".portada").getByRole("link", { name: "Cómo iniciar" })).toBeVisible();
    expect(await fondoBarra(page)).toBe("1");
  });
});

test("la foto de la portada es WebP responsive y se pide con prioridad alta", async ({ page }) => {
  await page.goto("/");
  const foto = page.locator(".portada-media img");
  await expect(foto).toHaveAttribute("fetchpriority", "high");
  expect(await foto.evaluate((i) => i.currentSrc)).toMatch(/\.webp$/);
  expect(await foto.getAttribute("srcset")).toContain("1280w");
});
