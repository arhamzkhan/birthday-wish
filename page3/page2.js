document.addEventListener("DOMContentLoaded", () => {
  const candle = document.querySelector(".velas");
  const tapText = document.getElementById("tapText");
  const wishText = document.getElementById("wishText");
  const nextBtn = document.getElementById("nextBtn");

  if (!candle) return;

  candle.addEventListener("click", () => {
    // prevent double click
    if (candle.classList.contains("blown")) return;

    // blow candle
    candle.classList.add("blown");

    // text transition
    if (tapText) tapText.style.opacity = "0";
    if (wishText) {
      setTimeout(() => wishText.classList.add("show"), 600);
    }

    // smoke
    const smoke = document.createElement("div");
    smoke.className = "smoke";
    candle.appendChild(smoke);
    setTimeout(() => smoke.remove(), 2000);

    // light confetti (not too much)
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement("div");
        confetti.className = "confetti";

        const size = Math.random() * 6 + 4;
        confetti.style.width = size + "px";
        confetti.style.height = size * 1.4 + "px";

        const colors = [
  "rgba(255, 160, 180, 0.9)",   // soft rose
  "rgba(255, 120, 160, 0.85)",  // pink petal
  "rgba(240, 90, 140, 0.8)"     // deeper pink
];

        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];

        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.animationDelay = Math.random() * 0.6 + "s";
        confetti.style.setProperty("--drift", (Math.random() * 80 - 40) + "px");

        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 3500);

    }

    // show button
    setTimeout(() => {
      if (nextBtn) nextBtn.classList.add("show");
    }, 1200);
  });
});
