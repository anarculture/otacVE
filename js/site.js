"use strict";

function mensaje(asunto, d) {
  return [asunto, "", "Nombre: " + d.nombre + " " + d.apellido, "Correo: " + d.correo, "Teléfono: " + d.telefono, "", d.text].join("\n");
}

function activarMenu() {
  const menu = document.getElementById("menu");
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a") && menu.hidePopover && menu.matches(":popover-open")) menu.hidePopover();
  });
  const enlaces = [...menu.querySelectorAll('a[href^="#"]')];
  const vigia = new IntersectionObserver((vistas) => {
    for (const v of vistas) {
      const a = enlaces.find((x) => x.hash === "#" + v.target.id);
      if (v.isIntersecting) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    }
  }, { rootMargin: "-40% 0px -55% 0px" });
  enlaces.forEach((a) => vigia.observe(document.querySelector(a.hash)));
}

function activarFormulario(form) {
  const campos = [...form.querySelectorAll("[data-error]")];
  form.noValidate = true;
  const revisar = (c) => {
    c.value = c.value.trim();
    const aviso = document.getElementById(c.id + "-error");
    const bien = c.checkValidity();
    c.setAttribute("aria-invalid", String(!bien));
    aviso.textContent = bien ? "" : c.dataset.error;
    return bien;
  };
  campos.forEach((c) => {
    c.addEventListener("blur", () => { if (c.value) revisar(c); });
    c.addEventListener("input", () => { if (c.getAttribute("aria-invalid") === "true" && c.checkValidity()) revisar(c); });
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const malos = campos.filter((c) => !revisar(c));
    if (malos.length) return malos[0].focus();
    const texto = mensaje(form.dataset.asunto, Object.fromEntries(new FormData(form)));
    window.open(form.action + "?text=" + encodeURIComponent(texto), "_blank", "noopener");
    const correo = Object.assign(document.createElement("a"), { textContent: "envíalo por correo", href: "mailto:elparaisodelreconocer@gmail.com?subject=" + encodeURIComponent(form.dataset.asunto) + "&body=" + encodeURIComponent(texto) });
    form.querySelector(".estado").replaceChildren("Abrimos WhatsApp con tu mensaje listo. Falta que presiones enviar ahí. ¿No se abrió? También puedes ", correo, ". Tus datos siguen en el formulario.");
  });
}

if (typeof module !== "undefined") module.exports = { mensaje };
else {
  activarMenu();
  document.querySelectorAll("form.formulario").forEach(activarFormulario);
}
