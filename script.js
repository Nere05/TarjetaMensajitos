const messages = [
  "Mi vida 💕",
  "Mi sol ☀️",
  "Contigo siempre 💖",
  "Mi corazón ❤️",
  "Mi dudito helmoso 💜",
  "Mi pequeñito dinosaulio 💚",
  "Mi bebito 💗"
];

const messagesContainer = document.querySelector(".messages");
const heartButton = document.getElementById("heartButton");

heartButton.addEventListener("click", () => {
  // Mensaje aleatorio
  const message = messages[Math.floor(Math.random() * messages.length)];

  // Crear burbuja
  const bubble = document.createElement("div");
  bubble.classList.add("bubble");
  bubble.textContent = message;

  // Posición inicial = centro del botón
  const buttonRect = heartButton.getBoundingClientRect();
  const startX = buttonRect.left + buttonRect.width / 2;
  const startY = buttonRect.top + buttonRect.height / 2;

  bubble.style.left = startX + "px";
  bubble.style.top = startY + "px";

  messagesContainer.appendChild(bubble);

  // Dirección aleatoria
  const angle = Math.random() * Math.PI * 2; // 0 a 360 grados
  const distance = 150 + Math.random() * 120; // hasta dónde se moverá
  const x = Math.cos(angle) * distance;
  const y = Math.sin(angle) * distance;

  // Animación
  bubble.animate(
    [
      { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
      { transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(0.8)`, opacity: 0 }
    ],
    {
      duration: 2500,
      easing: "ease-out",
      fill: "forwards"
    }
  );

  // Eliminar después de animarse
  setTimeout(() => {
    bubble.remove();
  }, 2600);
});
