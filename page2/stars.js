const container = document.getElementById("stars-container");

const STAR_COUNT = 220; // more stars but small

for (let i = 0; i < STAR_COUNT; i++) {
    const star = document.createElement("div");
    star.classList.add("star");

    // random position
    star.style.top = Math.random() * 100 + "vh";
    star.style.left = Math.random() * 100 + "vw";

    // random twinkle timing (less synchronized, more natural)
    star.style.animationDelay = (Math.random() * 8).toFixed(2) + "s";
    star.style.animationDuration = (5 + Math.random() * 4).toFixed(2) + "s";

    // tiny random size (1.3px to 2px)
    const size = 1.3 + Math.random() * 0.7;
    star.style.width = size + "px";
    star.style.height = size + "px";

    container.appendChild(star);
}
