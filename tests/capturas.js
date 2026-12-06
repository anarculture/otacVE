// capturas de página completa para revisión visual (no se comparan píxel a píxel)
const ANCHOS = [360, 1280];
const CARPETA = "capturas";

async function capturar(page, nombre) {
  const alto = page.viewportSize().height;
  for (const ancho of ANCHOS) {
    await page.setViewportSize({ width: ancho, height: alto });
    // recorre la página (sin el scroll suave del sitio) para que carguen las imágenes con loading="lazy"
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += innerHeight) {
        scrollTo({ top: y, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 50));
      }
      scrollTo({ top: 0, behavior: "instant" });
    });
    await page.waitForLoadState("networkidle");
    await page.screenshot({ path: `${CARPETA}/${nombre}-${ancho}.png`, fullPage: true, animations: "disabled" });
  }
}

module.exports = { capturar, ANCHOS };
