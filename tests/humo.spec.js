const { test, expect } = require("@playwright/test");
const { capturar } = require("./capturas");

test("el landing carga, muestra el titular y no tiene errores de consola", async ({ page }) => {
  const errores = [];
  page.on("console", (m) => m.type() === "error" && errores.push(m.text()));
  page.on("pageerror", (e) => errores.push(e.message));

  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "No hace falta creer, solo sentir" })).toBeVisible();
  await capturar(page, "inicio");
  expect(errores).toEqual([]);
});
