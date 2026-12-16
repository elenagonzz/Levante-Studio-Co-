// Levante Studio Co. JavaScript mínimo. Sin cookies, sin analítica.

// TODO: pega aquí la URL de tu calendario de reservas (Cal.com, Calendly...).
// Ejemplo: "https://cal.com/tu-usuario/llamada-20min"
// Si la dejas vacía, los botones "Reservar llamada" llevan al formulario.
const CALENDAR_URL = "";

if (CALENDAR_URL) {
  document.querySelectorAll(".js-cta").forEach((a) => {
    a.href = CALENDAR_URL;
    a.target = "_blank";
    a.rel = "noopener";
  });
  const slot = document.getElementById("calendar-slot");
  const link = document.getElementById("calendar-link");
  if (slot && link) {
    link.href = CALENDAR_URL;
    slot.hidden = false;
  }
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Aparición suave de bloques al hacer scroll.
const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && items.length) {
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  items.forEach((el) => io.observe(el));
}

// ===== Ejemplo interactivo: conversaciones inventadas, solo para ilustrar =====
const ESCENARIOS = [
  { tab: "Peluquería", biz: "Peluquería Ejemplo", pasos: [
    { t: "c", m: "Hola, ¿tenéis hueco este sábado por la mañana?" },
    { t: "b", m: "Hola. Ahora está cerrado, pero te ayudo. El sábado hay hueco a las 10:00 y a las 11:30. ¿Te reservo alguno?", log: "Respondió fuera de horario y ofreció dos huecos de la agenda." },
    { t: "c", m: "A las 10, para corte y color." },
    { t: "b", m: "Hecho. Sábado a las 10:00, corte y color. El viernes te escribo para confirmar.", log: "Reservó la cita y programó un recordatorio." },
    { t: "c", m: "¿Y cuánto cuesta el color con mechas?" },
    { t: "b", m: "Eso depende de tu pelo y lo valora el equipo en persona. Les paso tu pregunta y te contestan mañana a primera hora.", log: "Pregunta de precio: pasada a una persona. No se inventó nada.", humano: true }
  ]},
  { tab: "Clínica", biz: "Clínica Ejemplo", pasos: [
    { t: "c", m: "Buenas, ¿a qué hora abrís y dónde estáis?" },
    { t: "b", m: "Abrimos de 9:00 a 14:00 y de 16:00 a 19:00. Estamos en la calle Ejemplo, 12.", log: "Respondió con los datos del negocio: horario y dirección." },
    { t: "c", m: "Quiero cambiar mi cita del martes." },
    { t: "b", m: "Claro. ¿Te va mejor el miércoles a las 17:00 o el jueves a las 10:00?", log: "Ofreció dos huecos libres para mover la cita." },
    { t: "c", m: "Me duele mucho desde ayer, ¿puedo tomar algo?" },
    { t: "b", m: "Eso no puedo decidirlo yo. Aviso ahora mismo a la clínica para que te llamen.", log: "Tema de salud: pasado al instante a una persona. La IA no da consejos médicos.", humano: true }
  ]},
  { tab: "Taller", biz: "Taller Ejemplo", pasos: [
    { t: "c", m: "Hola, ¿cómo va mi coche? Lo dejé el lunes." },
    { t: "b", m: "No tengo la hora exacta de entrega. Se lo pregunto al taller y te escribimos hoy.", log: "No tenía el dato: lo pregunta a una persona en vez de inventarlo.", humano: true },
    { t: "c", m: "Vale. ¿Hacéis revisión previa a la ITV?" },
    { t: "b", m: "Sí. ¿Quieres que te reserve cita? Dime qué día te viene mejor.", log: "Respondió una pregunta frecuente y ofreció reservar." },
    { t: "c", m: "El jueves por la tarde." },
    { t: "b", m: "Anotado: jueves por la tarde. Te confirmo la hora exacta en cuanto el taller la fije.", log: "Anotó la petición de cita para que el taller la confirme." }
  ]},
  { tab: "Academia", biz: "Academia Ejemplo", pasos: [
    { t: "c", m: "¿Tenéis clases de inglés para adultos?" },
    { t: "b", m: "Sí, hay grupos de tarde, lunes y miércoles. ¿Te cuento los horarios?", log: "Respondió con la oferta de clases." },
    { t: "c", m: "Sí, y el precio de la matrícula." },
    { t: "b", m: "Los horarios te los paso ahora. Para el precio y la matrícula te escribe hoy una persona del centro.", log: "Precio y matrícula: pasados a una persona.", humano: true },
    { t: "c", m: "Perfecto, gracias." },
    { t: "b", m: "A ti. Que tengas buen día.", log: "Cerró la conversación." }
  ]}
];

(function () {
  const root = document.querySelector("[data-demo]");
  if (!root) return;
  const tabs = root.querySelector(".tabs"), chat = root.querySelector(".chat"),
        logEl = root.querySelector(".log-list"), biz = root.querySelector(".biz"),
        replay = root.querySelector(".replay");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let actual = 0, timers = [];

  function limpiar() { timers.forEach(clearTimeout); timers = []; chat.innerHTML = ""; logEl.innerHTML = ""; }
  function addMsg(p) {
    const d = document.createElement("div");
    d.className = "msg " + p.t; d.textContent = p.m; chat.appendChild(d);
    if (p.log) { const li = document.createElement("li"); li.textContent = p.log; if (p.humano) li.className = "human"; logEl.appendChild(li); }
    chat.scrollTop = chat.scrollHeight;
  }
  function fin(esc) {
    const hum = esc.pasos.some((p) => p.humano);
    if (hum) { const d = document.createElement("div"); d.className = "msg sys"; d.textContent = "Aviso enviado a una persona del negocio"; chat.appendChild(d); }
  }
  function reproducir(i) {
    actual = i; limpiar();
    const esc = ESCENARIOS[i]; biz.textContent = esc.biz;
    tabs.querySelectorAll(".tab").forEach((b, k) => b.setAttribute("aria-selected", k === i));
    if (reduce) { esc.pasos.forEach(addMsg); fin(esc); return; }
    let t = 300;
    esc.pasos.forEach((p) => {
      if (p.t === "b") {
        timers.push(setTimeout(() => { const ty = document.createElement("div"); ty.className = "typing"; ty.innerHTML = "<i></i><i></i><i></i>"; ty.id = "ty"; chat.appendChild(ty); }, t));
        t += 900;
        timers.push(setTimeout(() => { const ty = document.getElementById("ty"); if (ty) ty.remove(); addMsg(p); }, t));
        t += 700;
      } else {
        timers.push(setTimeout(() => addMsg(p), t));
        t += 1000;
      }
    });
    timers.push(setTimeout(() => fin(esc), t + 200));
  }

  ESCENARIOS.forEach((e, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "tab"; b.setAttribute("role", "tab"); b.textContent = e.tab;
    b.addEventListener("click", () => reproducir(i));
    tabs.appendChild(b);
  });
  replay.addEventListener("click", () => reproducir(actual));

  // Empieza al verse en pantalla
  let iniciado = false;
  const arrancar = () => { if (!iniciado) { iniciado = true; reproducir(0); } };
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((en, o) => { if (en[0].isIntersecting) { arrancar(); o.disconnect(); } }, { threshold: 0.25 }).observe(root);
  } else arrancar();
})();

// ===== Calculadora: usa los números del visitante. Nada se envía ni se guarda. =====
(function () {
  const f = document.querySelector("[data-calc]");
  if (!f) return;
  const g = (id) => document.getElementById(id);
  const ids = ["msgs", "min", "citas", "cmin"];
  let horas = 0;
  function calcular() {
    const v = {}; ids.forEach((k) => { v[k] = +g("c-" + k).value; g("o-" + k).textContent = v[k]; });
    horas = Math.round(((v.msgs * v.min * 26) + (v.citas * v.cmin * 4.3)) / 60);
    g("o-horas").textContent = horas;
    f._v = v;
  }
  ids.forEach((k) => g("c-" + k).addEventListener("input", calcular));
  calcular();
  g("calc-send").addEventListener("click", () => {
    const v = f._v, ta = document.getElementById("tiempo");
    if (ta) {
      const txt = "Calculo unas " + horas + " horas al mes entre mensajes (" + v.msgs + " al día) y citas (" + v.citas + " a la semana).";
      ta.value = ta.value ? ta.value + "\n" + txt : txt;
    }
    document.getElementById("contacto").scrollIntoView({ behavior: "smooth" });
    if (ta) setTimeout(() => ta.focus({ preventScroll: true }), 600);
  });
})();

// ===== Barra fija de reserva (móvil) y desplazamiento suave del sol =====
(function () {
  const bar = document.getElementById("sticky-cta");
  const hero = document.getElementById("top");
  const contacto = document.getElementById("contacto");
  const stage = document.querySelector(".stage");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let tick = false;
  function frame() {
    tick = false;
    const vh = window.innerHeight;
    if (bar && hero && contacto) {
      const pasadoHero = hero.getBoundingClientRect().bottom < 0;
      const enContacto = contacto.getBoundingClientRect().top < vh * 0.85;
      const mostrar = pasadoHero && !enContacto;
      bar.classList.toggle("show", mostrar);
      bar.setAttribute("aria-hidden", mostrar ? "false" : "true");
      const a = bar.querySelector("a"); if (a) a.tabIndex = mostrar ? 0 : -1;
    }
    if (stage && !reduce) {
      const r = stage.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, 1 - (r.top + r.height / 2) / vh));
      stage.style.setProperty("--p", p.toFixed(3));
    }
  }
  window.addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(frame); } }, { passive: true });
  window.addEventListener("resize", frame);
  frame();
})();
