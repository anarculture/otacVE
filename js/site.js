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

const quieto = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// cada scroll pide a lo sumo un cálculo por cuadro
function alDesplazar(calcular) {
  let pendiente = false;
  const pedir = () => {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(() => { pendiente = false; calcular(); });
  };
  calcular();
  addEventListener("scroll", pedir, { passive: true });
  addEventListener("resize", pedir);
}

// sin JavaScript la barra queda opaca; aquí se vuelve transparente mientras la portada está detrás
function activarBarra() {
  const barra = document.querySelector(".barra");
  const sobre = document.querySelector(".portada + .sobre");
  if (!barra || !sobre) return;
  // la portada puede quedarse fija (sticky): lo que cuenta es si el contenido ya llegó a la barra
  alDesplazar(() => barra.classList.toggle("transparente", sobre.getBoundingClientRect().top > barra.offsetHeight));
}

function activarLinea(linea) {
  if (quieto()) return;
  // mismo quiebre que el CSS: desde 60rem los pasos van en fila y el trazo es horizontal
  const enFila = matchMedia("(min-width: 60rem)");
  alDesplazar(() => {
    const r = linea.getBoundingClientRect();
    // el trazo se llena con una línea de lectura al 60 % de la pantalla: en fila, mientras los números
    // suben del 60 al 20 % y siguen a la vista; en columna, mientras la línea de lectura recorre los pasos
    const recorrido = enFila.matches ? innerHeight * 0.4 : r.height;
    const avance = (innerHeight * 0.6 - r.top) / recorrido;
    linea.style.setProperty("--avance", Math.min(1, Math.max(0, avance)).toFixed(3));
  });
}

// --p va de 0, cuando la sección asoma por abajo, a 1. Con data-baja="color" llega a 1 al subir el borde de la sección al 40 % de la pantalla
// (la foto ya está a color antes de leerla); sin valor, a 1 cuando la sección sale por arriba, para mover la foto durante todo el cruce.
function activarBaja(seccion) {
  if (quieto()) return;
  const recorrido = (r) => (seccion.dataset.baja === "color" ? innerHeight * 0.6 : innerHeight + r.height);
  alDesplazar(() => {
    const r = seccion.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight - r.top) / recorrido(r)));
    seccion.style.setProperty("--p", p.toFixed(3));
  });
}

// el video de la portada: horizontal o vertical según la pantalla, con webm y mp4; la foto queda debajo si no arranca
function activarVideo(video) {
  if (quieto() || (navigator.connection && navigator.connection.saveData)) return;
  const vertical = matchMedia("(max-width: 59.99rem) and (orientation: portrait)");
  const montar = () => {
    const base = vertical.matches ? video.dataset.vertical : video.dataset.horizontal;
    if (video.dataset.montado === base) return;
    video.dataset.montado = base;
    video.classList.remove("lista");
    video.replaceChildren(...[["webm", "video/webm"], ["mp4", "video/mp4"]].map(([ext, tipo]) => Object.assign(document.createElement("source"), { src: `${base}.${ext}`, type: tipo })));
    video.load();
    video.play().catch(() => {});
  };
  video.addEventListener("playing", () => video.classList.add("lista"));
  vertical.addEventListener("change", montar);
  montar();
}

// El entorno: las fotos se cruzan solas; el botón de pausa es obligatorio porque pasan sin que la persona haga nada
function activarRota(rota) {
  const fotos = [...rota.querySelectorAll("img")];
  let actual = 0;
  let detenido = quieto();
  let reloj = null;
  const boton = Object.assign(document.createElement("button"), { type: "button", className: "rota-pausa" });
  const mostrar = (n) => {
    actual = (n + fotos.length) % fotos.length;
    fotos.forEach((f, i) => { f.classList.toggle("actual", i === actual); f.setAttribute("aria-hidden", String(i !== actual)); });
  };
  const programar = () => {
    clearInterval(reloj);
    reloj = !detenido && !document.hidden ? setInterval(() => mostrar(actual + 1), 5000) : null;
    boton.textContent = detenido ? "Reanudar fotos" : "Pausar fotos";
  };
  boton.addEventListener("click", () => { detenido = !detenido; programar(); });
  rota.append(boton);
  document.addEventListener("visibilitychange", programar);
  if (quieto()) boton.hidden = true;
  mostrar(0);
  programar();
}

const INTERVALO = 9000;

function activarCarrusel(carrusel) {
  const pista = carrusel.querySelector(".articulos");
  const citas = [...pista.children];
  const controles = carrusel.querySelector(".carrusel-controles");
  const pausa = controles.querySelector("[data-pausa]");
  const cuenta = controles.querySelector(".carrusel-cuenta");
  let actual = 0;
  let reloj = null;
  let detenido = quieto(); // con movimiento reducido no avanza solo
  let encima = false;
  let dentro = false;

  citas.forEach((c, i) => {
    c.setAttribute("role", "group");
    c.setAttribute("aria-roledescription", "cita");
    c.setAttribute("aria-label", `${i + 1} de ${citas.length}`);
  });
  pista.tabIndex = 0;
  carrusel.classList.add("activo");
  controles.hidden = false;
  if (quieto()) pausa.hidden = true;

  const mostrar = (n, paso) => {
    actual = (n + citas.length) % citas.length;
    citas.forEach((c, i) => {
      c.classList.toggle("actual", i === actual);
      c.style.setProperty("--desde", (i === actual ? paso : -paso) * 1.5 + "rem");
    });
    cuenta.textContent = `${actual + 1} / ${citas.length}`;
  };
  const girando = () => !detenido && !encima && !dentro && !document.hidden;
  const programar = () => {
    clearInterval(reloj);
    reloj = girando() ? setInterval(() => mostrar(actual + 1, 1), INTERVALO) : null;
    // los lectores de pantalla anuncian la cita solo cuando la persona la cambia
    pista.setAttribute("aria-live", reloj ? "off" : "polite");
    pausa.textContent = detenido ? "Reanudar" : "Pausar";
  };
  const mover = (paso) => { mostrar(actual + paso, paso); programar(); };

  controles.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b === pausa) { detenido = !detenido; programar(); }
    else mover(Number(b.dataset.paso));
  });
  carrusel.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); mover(e.key === "ArrowRight" ? 1 : -1); }
  });
  carrusel.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { encima = true; programar(); } });
  carrusel.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") { encima = false; programar(); } });
  carrusel.addEventListener("focusin", () => { dentro = true; programar(); });
  carrusel.addEventListener("focusout", (e) => { if (!carrusel.contains(e.relatedTarget)) { dentro = false; programar(); } });
  document.addEventListener("visibilitychange", programar);

  let inicio = null;
  pista.addEventListener("pointerdown", (e) => { inicio = { x: e.clientX, y: e.clientY }; });
  pista.addEventListener("pointerup", (e) => {
    if (!inicio) return;
    const dx = e.clientX - inicio.x, dy = e.clientY - inicio.y;
    inicio = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) mover(dx < 0 ? 1 : -1);
  });
  pista.addEventListener("pointercancel", () => { inicio = null; });

  mostrar(0, 1);
  programar();
}

if (typeof module !== "undefined") module.exports = { mensaje };
else {
  activarMenu();
  activarBarra();
  document.querySelectorAll(".linea").forEach(activarLinea);
  document.querySelectorAll(".carrusel").forEach(activarCarrusel);
  document.querySelectorAll("[data-baja]").forEach(activarBaja);
  document.querySelectorAll(".portada-video").forEach(activarVideo);
  document.querySelectorAll(".rota").forEach(activarRota);
  document.querySelectorAll("form.formulario").forEach(activarFormulario);
}
