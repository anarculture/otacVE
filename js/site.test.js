// node js/site.test.js
const assert = require("node:assert");
const { mensaje } = require("./site.js");
const t = mensaje("Postulación de voluntariado", { nombre: "Ana", apellido: "Pérez", correo: "a@b.co", telefono: "0414-1234567", text: "Huerto & cocina" });
assert.strictEqual(t, "Postulación de voluntariado\n\nNombre: Ana Pérez\nCorreo: a@b.co\nTeléfono: 0414-1234567\n\nHuerto & cocina");
assert.ok(encodeURIComponent(t).includes("Huerto%20%26%20cocina"));
console.log("ok");
