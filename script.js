// IMAGENS
const PAGES = [
  "imagens/foto1.png",
  "imagens/foto2.png",
  "imagens/foto3.png",
  "imagens/foto4.png",
  "imagens/foto5.png"
];

const flipbook = document.getElementById("flipbook");
const counter = document.getElementById("counter");

let current = 0;

// PÁGINAS COM PINCH ZOOM
PAGES.forEach((src, i) => {
  const page = document.createElement("div");
  page.className = "page";
  page.style.zIndex = PAGES.length - i;

  page.innerHTML = `<img src="${src}" class="zoomable">`;

  flipbook.appendChild(page);
});

// CONTADOR
function updateCounter() {
  counter.textContent = `${current + 1} / ${PAGES.length}`;
}
updateCounter();


// FLIP DE PÁGINA

document.getElementById("next").onclick = nextPage;
document.getElementById("prev").onclick = prevPage;

function nextPage() {
  if (current >= PAGES.length - 1) return;

  const pages = document.querySelectorAll(".page");
  const page = pages[current];

  // REMOVE O ESTADO ANTERIOR
  page.classList.remove("flipped");

  // FORÇA O NAVEGADOR AO ESTADO INICIAL
  void page.offsetWidth;

  // ANIMAÇÃO SUAVE
  page.classList.add("flipped");

  current++;
  updateCounter();
}


function prevPage() {
  if (current <= 0) return;
  document.querySelectorAll(".page")[current - 1].classList.remove("flipped");
  current--;
  updateCounter();
}


// SWIPE MOBILE PARA VIRAR PÁGINA
let startX = 0;

flipbook.addEventListener("touchstart", e => {
  if (e.touches.length === 1) {
    startX = e.touches[0].clientX;
  }
});

flipbook.addEventListener("touchend", e => {
  const endX = e.changedTouches[0].clientX;
  const diff = endX - startX;

  if (Math.abs(diff) > 80) {
    if (diff < 0) nextPage();
    else prevPage();
  }
});


// PINCH TO ZOOM

let scale = 1;
let lastScale = 1;
let posX = 0, posY = 0;
let lastX = 0, lastY = 0;
let initialDistance = 0;

function distance(touches) {
  const [a, b] = touches;
  return Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY);
}

flipbook.addEventListener("touchstart", e => {
  const img = document.querySelectorAll(".page")[current].querySelector("img");

  if (e.touches.length === 2) {
    initialDistance = distance(e.touches);
    lastScale = scale;
  }

  if (e.touches.length === 1 && scale > 1) {
    lastX = e.touches[0].clientX - posX;
    lastY = e.touches[0].clientY - posY;
  }
});

flipbook.addEventListener("touchmove", e => {
  const img = document.querySelectorAll(".page")[current].querySelector("img");

  // PINCH
  if (e.touches.length === 2) {
    const newDist = distance(e.touches);
    scale = Math.min(3, Math.max(1, lastScale * (newDist / initialDistance)));
    img.style.transform = `scale(${scale}) translate(${posX}px, ${posY}px)`;
    e.preventDefault();
  }

  // PAN
  if (e.touches.length === 1 && scale > 1) {
    posX = e.touches[0].clientX - lastX;
    posY = e.touches[0].clientY - lastY;
    img.style.transform = `scale(${scale}) translate(${posX}px, ${posY}px)`;
    e.preventDefault();
  }
});

flipbook.addEventListener("touchend", e => {
  const img = document.querySelectorAll(".page")[current].querySelector("img");

  // RESET
  if (scale === 1) {
    posX = 0;
    posY = 0;
    img.style.transform = "scale(1) translate(0,0)";
  }
});
