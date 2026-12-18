/* ==========================================================
   Angel Caldas FingerStyle - funciones.js
   Edita las listas de abajo para agregar tus videos y enlaces.
   ========================================================== */

// ---------- 1. TUS VIDEOS (archivos guardados en la carpeta "videos") ----------
// "archivo" es el nombre exacto del .mp4 dentro de la carpeta videos/.
// Para agregar más videos: copia el .mp4 a esa carpeta y añade una línea aquí.
const listaVideos = [
  { titulo: "Come as you are",       archivo: "Angel Caldas FingerStyle - Come as you are.mp4" },
  { titulo: "Intro Come as you are", archivo: "Angel Caldas FingerStyle - Intro Come as you are.mp4" },
  { titulo: "Yesterday",             archivo: "Angel Caldas FingerStyle - Yesterday.mp4" },
  { titulo: "Jingle bells",          archivo: "Angel Caldas FingerStyle - Jingle bells.mp4" },
  { titulo: "Right here waiting",    archivo: "Angel Caldas FingerStyle - Right here waiting.mp4" },
  { titulo: "Dust in the wind",      archivo: "Angel Caldas FingerStyle - Dust in the wind.mp4" },
  { titulo: "Make you feel my love", archivo: "Angel Caldas FingerStyle - Make you feel my love.mp4" },
  { titulo: "My heart will go on",   archivo: "Angel Caldas FingerStyle - My heart will go on.mp4" },
  { titulo: "River flows in you",    archivo: "Angel Caldas FingerStyle - River flows in you.mp4" }
];

// ---------- 2. TUS ENLACES (aparecen en el encabezado, junto al nombre) ----------
// "icono" es el logo original completo (SVG) con sus colores de marca.
const listaEnlaces = [
  {
    nombre: "YouTube",
    direccion: "https://youtube.com/@angelcaldas.musica",
    icono: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="0.5" y="3.5" width="23" height="17" rx="5" fill="#FF0000"/>
        <path d="M9.6 8.4v7.2l6.2-3.6z" fill="#FFFFFF"/>
      </svg>`
  },
  {
    nombre: "Instagram",
    direccion: "https://www.instagram.com/angel_rafael_01",
    icono: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <defs>
          <linearGradient id="degradadoInstagram" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stop-color="#FEDA75"/>
            <stop offset="0.3" stop-color="#FA7E1E"/>
            <stop offset="0.55" stop-color="#D62976"/>
            <stop offset="0.8" stop-color="#962FBF"/>
            <stop offset="1" stop-color="#4F5BD5"/>
          </linearGradient>
        </defs>
        <rect x="0.5" y="0.5" width="23" height="23" rx="6.5" fill="url(#degradadoInstagram)"/>
        <rect x="5" y="5" width="14" height="14" rx="4" fill="none" stroke="#FFFFFF" stroke-width="1.7"/>
        <circle cx="12" cy="12" r="3.2" fill="none" stroke="#FFFFFF" stroke-width="1.7"/>
        <circle cx="16.4" cy="7.6" r="1" fill="#FFFFFF"/>
      </svg>`
  },
  {
    nombre: "Gmail",
    direccion: "mailto:angelcaldas.music@gmail.com",
    icono: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="1" y="4" width="22" height="16" rx="2.5" fill="#FFFFFF"/>
        <path d="M1 7v10.5A2.5 2.5 0 0 0 3.5 20H6V10.2L1 7z" fill="#4285F4"/>
        <path d="M23 7v10.5a2.5 2.5 0 0 1-2.5 2.5H18V10.2L23 7z" fill="#34A853"/>
        <path d="M1 6.5A2.5 2.5 0 0 1 3.5 4H4l8 6 8-6h.5A2.5 2.5 0 0 1 23 6.5V7l-5 3.2V7.4l-6 4.5-6-4.5v2.8L1 7z" fill="#EA4335"/>
      </svg>`
  }
];

// ---------- 3. VIDEOS: cada tarjeta lleva su reproductor ----------
const contenedorVideos = document.getElementById("rejillaVideos");

listaVideos.forEach((video, posicion) => {
  // encodeURI convierte los espacios del nombre del archivo en %20
  const rutaVideo = "videos/" + encodeURI(video.archivo);

  const tarjeta = document.createElement("article");
  tarjeta.className = "video revelar";
  tarjeta.style.transitionDelay = (posicion % 3) * 0.12 + "s"; // aparecen en cascada

  // El video NO carga su archivo todavía: se asigna "src" cuando la tarjeta
  // se hace visible (ahorra datos y hace la página más rápida)
  const marco = document.createElement("div");
  marco.className = "video__marco";
  const reproductor = document.createElement("video");
  reproductor.controls = true;
  reproductor.preload = "metadata";
  reproductor.setAttribute("playsinline", "");
  reproductor.dataset.ruta = rutaVideo + "#t=0.5";
  marco.appendChild(reproductor);

  // textContent evita que un título con símbolos rompa el HTML
  const titulo = document.createElement("h3");
  titulo.className = "video__titulo";
  titulo.textContent = video.titulo;

  tarjeta.append(marco, titulo);

  // Al reproducir uno, se pausan los demás
  reproductor.addEventListener("play", (evento) => {
    document.querySelectorAll(".video video").forEach((otro) => {
      if (otro !== evento.target) otro.pause();
    });
  });

  contenedorVideos.appendChild(tarjeta);
});

// ---------- 4. ENLACES DEL ENCABEZADO ----------
const contenedorEnlaces = document.getElementById("listaEnlaces");

listaEnlaces.forEach((enlace) => {
  // Los enlaces de correo (mailto:) no necesitan abrirse en otra pestaña
  const esCorreo = enlace.direccion.startsWith("mailto:");
  const atributosExternos = esCorreo ? "" : 'target="_blank" rel="noopener noreferrer"';

  const elemento = document.createElement("li");
  elemento.innerHTML = `
    <a href="${enlace.direccion}" ${atributosExternos} aria-label="${enlace.nombre}" title="${enlace.nombre}">
      ${enlace.icono}
      <span class="sr-only">${enlace.nombre}</span>
    </a>`;
  contenedorEnlaces.appendChild(elemento);
});

// ---------- 5. PORTADA: diapositivas con puntos (cambia sola cada 6 s) ----------
const diapositivas = document.querySelectorAll(".diapositiva");
const portada = document.querySelector(".portada");
const contenedorPuntos = document.getElementById("puntos");
const prefiereMenosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let indiceActual = 0;
let temporizador;

function mostrarDiapositiva(indice) {
  indiceActual = indice;
  diapositivas.forEach((d, i) => d.classList.toggle("activa", i === indice));
  contenedorPuntos.querySelectorAll(".punto").forEach((p, i) => p.classList.toggle("activo", i === indice));
}

function detenerTemporizador() {
  clearInterval(temporizador);
}

function reiniciarTemporizador() {
  detenerTemporizador();
  // Respeta a quienes prefieren menos movimiento: no rota sola
  if (prefiereMenosMovimiento) return;
  temporizador = setInterval(() => mostrarDiapositiva((indiceActual + 1) % diapositivas.length), 6000);
}

diapositivas.forEach((_, indice) => {
  const punto = document.createElement("button");
  punto.className = "punto";
  punto.setAttribute("aria-label", `Diapositiva ${indice + 1}`);
  punto.addEventListener("click", () => { mostrarDiapositiva(indice); reiniciarTemporizador(); });
  contenedorPuntos.appendChild(punto);
});

// La portada se pausa mientras el mouse está encima o la pestaña está oculta
portada.addEventListener("mouseenter", detenerTemporizador);
portada.addEventListener("mouseleave", reiniciarTemporizador);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) detenerTemporizador(); else reiniciarTemporizador();
});

mostrarDiapositiva(0);
reiniciarTemporizador();

// ---------- 6. SCROLL: progreso, sombra del encabezado y botón subir ----------
const barraProgreso = document.getElementById("progreso");
const encabezado = document.getElementById("encabezado");
const botonSubir = document.getElementById("botonSubir");
let esperandoCuadro = false;

function actualizarScroll() {
  const recorrido = document.documentElement.scrollHeight - window.innerHeight;
  barraProgreso.style.width = (recorrido > 0 ? (window.scrollY / recorrido) * 100 : 0) + "%";
  encabezado.classList.toggle("compacto", window.scrollY > 10);
  botonSubir.classList.toggle("visible", window.scrollY > 400);
  esperandoCuadro = false;
}

// requestAnimationFrame evita recalcular más de una vez por cuadro
function alHacerScroll() {
  if (!esperandoCuadro) {
    esperandoCuadro = true;
    requestAnimationFrame(actualizarScroll);
  }
}
window.addEventListener("scroll", alHacerScroll, { passive: true });
actualizarScroll();

// ---------- 7. APARICIÓN AL HACER SCROLL + CARGA PEREZOSA DE VIDEOS ----------
const elementosRevelar = document.querySelectorAll(".revelar");

// Asigna el archivo del video (si la tarjeta tiene uno) y la muestra
function revelarElemento(elemento) {
  elemento.classList.add("visible");
  const reproductor = elemento.querySelector("video[data-ruta]");
  if (reproductor) {
    reproductor.src = reproductor.dataset.ruta;
    reproductor.removeAttribute("data-ruta");
  }
}

if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        revelarElemento(entrada.target);
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.15 });
  elementosRevelar.forEach((el) => observador.observe(el));
} else {
  elementosRevelar.forEach(revelarElemento);
}

// ---------- 8. AÑO DEL PIE ----------
document.getElementById("anioActual").textContent = new Date().getFullYear();