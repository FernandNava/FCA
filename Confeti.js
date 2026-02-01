// Confetis

//
// 1. Configuración Inicial
//
window.oncontextmenu = function () {
  return false;
};

const canvasConfeti = document.getElementById("canvas1"); // Lienzo
const ctxConfeti = canvasConfeti.getContext("2d"); // Contexto

let ancho = (canvasConfeti.width = window.innerWidth);
let alto = (canvasConfeti.height = window.innerHeight);

let confetis = [];

const coloresConfeti = [
  "#A5D6A7",
  "#81C784",
  "#66BB6A",
  "#4CAF50",
  "#2E7D32",
  "#C8E6C9",
  "#FFFFFF"
];

//
// 2. Crear Confeti
//
function crearConfeti() {
  const cantidad = 100;
  for (let i = 0; i < cantidad; i++) {
    confetis.push({
      x: Math.random() * ancho,
      y: Math.random() * -alto,
      r: Math.random() * 5 + 2,
      color: coloresConfeti[Math.floor(Math.random() * coloresConfeti.length)],
      velocidadY: Math.random() * 2 + 1,
    });
  }
}

//
// 3. Dibujar y Mover Confeti
//
function animarConfeti() {
  // ⬇️ LIMPIAMOS EL CANVAS (TRANSPARENTE)
  ctxConfeti.clearRect(0, 0, ancho, alto);

  for (let i = 0; i < confetis.length; i++) {
    let confetiActual = confetis[i];

    ctxConfeti.beginPath();
    ctxConfeti.arc(
      confetiActual.x,
      confetiActual.y,
      confetiActual.r,
      0,
      Math.PI * 2
    );
    ctxConfeti.fillStyle = confetiActual.color;
    ctxConfeti.fill();

    // Movimiento
    confetiActual.y += confetiActual.velocidadY;

    if (confetiActual.y > alto) {
      confetiActual.y = -10;
      confetiActual.x = Math.random() * ancho;
    }
  }

  requestAnimationFrame(animarConfeti);
}

crearConfeti();

// Esperar 1.5s antes de iniciar
setTimeout(() => {
  animarConfeti();
}, 1500);
