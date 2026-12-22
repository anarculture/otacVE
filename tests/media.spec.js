// media real que mandó la clienta el 17-dic-2026: video de dron, fotos que rotan, fondos, petroglifos y fotos de medicinas
const { test, expect } = require("@playwright/test");

const pseudo = (loc, prop) => loc.evaluate((e, p) => getComputedStyle(e, "::before")[p], prop);

// el video de la portada: horizontal en pantalla ancha, vertical en teléfono
for (const [ancho, alto, base] of [[1280, 800, "assets/video/portada"], [360, 740, "assets/video/portada-movil"]]) {
  test(`a ${ancho}×${alto} la portada reproduce el video ${base.split("/").pop()}`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: alto });
    await page.goto("/");
    const video = page.locator(".portada-video");
    await expect(video).toHaveClass(/lista/);
    expect(await video.evaluate((v) => v.currentSrc)).toContain(base + ".");
    expect(await video.evaluate((v) => !v.paused && v.videoWidth > 0)).toBe(true);
    await expect(video).toHaveJSProperty("muted", true);
    await expect(video).toHaveJSProperty("loop", true);
    await expect(page.locator(".bruma")).toHaveCount(1);
  });
}

test("con movimiento reducido la portada no monta el video y queda la foto", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".portada-video source")).toHaveCount(0);
  await expect(page.locator(".portada-video")).toBeHidden();
  await expect(page.locator(".portada-media img")).toBeVisible();
});

test("El entorno rota seis fotos reales, se puede pausar y sin script muestra la primera", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  const fotos = page.locator("#rota img");
  await expect(fotos).toHaveCount(6);
  const nombres = ["Cosecha del huerto", "Habitación", "Plato de comida", "petroglifos", "colibrí", "recostada"];
  for (const [i, n] of nombres.entries()) await expect(fotos.nth(i)).toHaveAttribute("alt", new RegExp(n));
  const actual = () => fotos.evaluateAll((fs) => fs.findIndex((f) => f.classList.contains("actual")));
  expect(await actual()).toBe(0);
  await page.locator("#rota").scrollIntoViewIfNeeded();
  await page.clock.runFor(5100);
  expect(await actual()).toBe(1);
  await page.getByRole("button", { name: "Pausar fotos" }).click();
  await page.clock.runFor(20000);
  expect(await actual()).toBe(1);
  await page.getByRole("button", { name: "Reanudar fotos" }).click();
  await page.clock.runFor(5100);
  expect(await actual()).toBe(2);
  for (const f of await fotos.all()) expect(await f.evaluate((i) => i.complete && i.naturalWidth > 0 || i.loading === "lazy")).toBe(true);
});

test("Contacto, Seguridad y Quién atiende llevan foto de fondo", async ({ page }) => {
  await page.goto("/");
  for (const [id, archivo] of [["contacto", "contacto-1920"], ["seguridad", "seguridad-1920"], ["equipo", "quien-1920"]]) {
    expect(await pseudo(page.locator("#" + id), "backgroundImage"), id).toContain(archivo);
  }
  await expect(page.locator("#contacto")).toContainText("Empieza por una valoración.");
});

test("Seguridad mueve su foto suavemente al bajar", async ({ page }) => {
  await page.goto("/");
  const s = page.locator("#seguridad");
  await s.evaluate((e) => e.scrollIntoView({ behavior: "instant", block: "start" }));
  await expect.poll(() => s.evaluate((e) => e.style.getPropertyValue("--p"))).not.toBe("");
  const antes = await pseudo(s, "transform");
  await page.evaluate(() => scrollBy({ top: 500, behavior: "instant" }));
  await expect.poll(() => pseudo(s, "transform")).not.toBe(antes);
});

test("Quién atiende pasa de blanco y negro a color al bajar", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const s = page.locator("#equipo");
  const gris = () => pseudo(s, "filter");
  await page.evaluate(() => { const e = document.getElementById("equipo"); scrollTo({ top: e.getBoundingClientRect().top + scrollY - innerHeight + 40, behavior: "instant" }); });
  await expect.poll(gris).toMatch(/grayscale\((0\.[5-9]|1)/);
  await page.evaluate(() => { const e = document.getElementById("equipo"); scrollTo({ top: e.getBoundingClientRect().top + scrollY - innerHeight * 0.3, behavior: "instant" }); });
  await expect.poll(gris).toMatch(/grayscale\((0|0\.0\d*)\)|none/);
});

test("con movimiento reducido las fotos de fondo quedan quietas y en color", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.locator("#equipo").scrollIntoViewIfNeeded();
  expect(await pseudo(page.locator("#equipo"), "filter")).toMatch(/none|grayscale\(0\)/);
  expect(await page.locator("#seguridad").evaluate((e) => e.style.getPropertyValue("--p"))).toBe("");
});

test("«Es derecho humano» lleva los petroglifos calcados sobre el fondo plano", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const p = page.locator("#derechos .petroglifos");
  const caja = await p.boundingBox();
  expect(caja.width).toBeGreaterThan(200);
  expect(await p.evaluate((e) => getComputedStyle(e).maskImage || getComputedStyle(e).webkitMaskImage)).toContain("petroglifos.svg");
  const svg = await page.request.get("/assets/img/petroglifos.svg");
  expect(svg.ok()).toBe(true);
  expect(await svg.text()).toContain("<path");
  expect(await page.locator("#derechos").evaluate((e) => getComputedStyle(e).backgroundColor)).toBe("rgb(44, 68, 80)");
});

test("las medicinas Rapé y Ñuá (Yopo) llevan su foto real", async ({ page }) => {
  await page.goto("/");
  for (const medicina of ["Rapé", "Ñuá (Yopo)"]) {
    const img = page.locator("#medicinas .tesela", { hasText: medicina }).locator("img");
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((i) => i.complete && i.naturalWidth)).toBe(600);
  }
  await expect(page.locator("#medicinas .tesela[data-pendiente]")).toHaveCount(5);
});

// OTAC-31 aprobado por el capitán: las 9 tarjetas PISBI llevan foto libre de Pexels, con atribución a sus 9 autores
test("las 9 tarjetas PISBI llevan su foto de Pexels y la atribución", async ({ page }) => {
  await page.goto("/");
  const imgs = page.locator("#populares .pisbi-imagen img");
  await expect(imgs).toHaveCount(9);
  for (let i = 0; i < 9; i++) {
    await imgs.nth(i).scrollIntoViewIfNeeded();
    await expect.poll(() => imgs.nth(i).evaluate((e) => e.complete && e.naturalWidth)).toBe(900);
  }
  await expect(page.locator("#populares .creditos-fotos a")).toHaveCount(9);
});
