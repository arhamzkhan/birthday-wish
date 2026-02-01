// -------------------------
// STAR FIELD (STATIC)
// -------------------------
const starCanvas = document.querySelector(".star-layer");
const sctx = starCanvas.getContext("2d");

function resizeStars() {
    starCanvas.width = window.innerWidth;
    starCanvas.height = window.innerHeight;
    drawStars();
}

function drawStars() {
    sctx.clearRect(0, 0, starCanvas.width, starCanvas.height);
    for (let i = 0; i < 180; i++) {
        const x = Math.random() * starCanvas.width;
        const y = Math.random() * starCanvas.height;
        const size = Math.random() * 2;
        sctx.fillStyle = "white";
        sctx.fillRect(x, y, size, size);
    }
}

resizeStars();
window.addEventListener("resize", resizeStars);

// -------------------------
// QUESTION REVEAL
// -------------------------
const secretBox = document.getElementById("secretBox");
const revealed = document.getElementById("revealedQuestion");
const questionContainer = document.getElementById("questionContainer");

secretBox.addEventListener("click", () => {
    secretBox.style.opacity = "0";
    setTimeout(() => {
        secretBox.style.display = "none";
        revealed.classList.remove("hidden");
        revealed.style.opacity = "1";
    }, 600);
});

// -------------------------
// RUNAWAY "NO" BUTTON
// -------------------------
const noBtn = document.getElementById("noBtn");

noBtn.addEventListener('mouseover', () => {
    song1.pause();  // Stop song1 when TAP ME clicked
    const box = noBtn.getBoundingClientRect();
    const container = questionContainer.getBoundingClientRect();

    let offsetX = (Math.random() * 300 - 150);
    let offsetY = (Math.random() * 200 - 100);

    let newX = noBtn.offsetLeft + offsetX;
    let newY = noBtn.offsetTop + offsetY;

    const maxX = container.width - box.width - 20;
    const maxY = container.height - box.height - 20;

    if (newX < 20) newX = 20;
    if (newY < 20) newY = 20;
    if (newX > maxX) newX = maxX;
    if (newY > maxY) newY = maxY;

    noBtn.style.left = newX + "px";
    noBtn.style.top = newY + "px";
});

// -------------------------
// YES BUTTON → FADE OUT
// -------------------------
const yesBtn = document.getElementById("yesBtn");

yesBtn.addEventListener("click", () => {

    song2.play();  // Start song2 for fireworks

    // Hide question UI
    questionContainer.style.opacity = "0";
    questionContainer.style.pointerEvents = "none";

    // Fade out stars
    starCanvas.style.transition = "opacity 2s ease";
    starCanvas.style.opacity = "0";

    // Fade screen to black
    document.querySelector(".blackout").style.opacity = "1";

    setTimeout(() => {
        starCanvas.remove();
        startFireworks();
    }, 2000);
});

// -------------------------
// FIREWORKS
// -------------------------
function startFireworks() {
    const fw = document.getElementById("fireworks");
    fw.width = window.innerWidth;
    fw.height = window.innerHeight;
    fw.style.opacity = "1";

    const ctx = fw.getContext("2d");
    let particles = [];

    function spawnFirework() {
        song2.play();
        const x = Math.random() * fw.width;
        const y = fw.height;
        const speed = 4 + Math.random() * 2;
        const color = `hsl(${Math.random()*360}, 70%, 65%)`;

        particles.push({ x, y, speed, color, exploded: false });
    }

    function animate() {
        ctx.clearRect(0, 0, fw.width, fw.height);

        particles.forEach(p => {
            if (!p.exploded) {
                p.y -= p.speed;
                p.speed *= 0.98;

                ctx.beginPath();
                ctx.arc(p.x, p.y, 2, 0, Math.PI*2);
                ctx.fillStyle = p.color;
                ctx.fill();

                if (p.speed < 0.5) {
                    p.exploded = true;
                    p.children = [];

                    for (let i=0; i<30; i++) {
                        p.children.push({
                            x: p.x,
                            y: p.y,
                            angle: Math.random() * Math.PI * 2,
                            speed: Math.random() * 3 + 1.5,
                            life: 30,
                            color: p.color
                        });
                    }
                }
            } else {
                p.children.forEach(c => {
                    c.x += Math.cos(c.angle) * c.speed;
                    c.y += Math.sin(c.angle) * c.speed;
                    c.life--;

                    ctx.globalAlpha = c.life / 30;
                    ctx.beginPath();
                    ctx.arc(c.x, c.y, 2, 0, Math.PI*2);
                    ctx.fillStyle = c.color;
                    ctx.fill();
                    ctx.globalAlpha = 1;
                });
                p.children = p.children.filter(c => c.life > 0);
            }
        });

        particles = particles.filter(p => p.exploded ? p.children.length > 0 : true);
        requestAnimationFrame(animate);
    }

    animate();

    let spawnInterval = setInterval(spawnFirework, 400);

    setTimeout(() => {
        clearInterval(spawnInterval);

        fw.style.transition = "opacity 2s ease";
        fw.style.opacity = "0";

        setTimeout(showMessages, 2000);
    }, 10000);
}

// -------------------------
// MESSAGES & FINAL BUTTON
// -------------------------
const messageLayer = document.getElementById("messageLayer");
const msgText = document.getElementById("msgText");

function showMessages() {
    messageLayer.classList.remove("hidden");

    const messages = [
        "It's your day, I hope you enjoy it!",
        "ILY!"
    ];

    let i = 0;

    function showNext() {
        if (i >= messages.length) return showHomeBtn();

        msgText.textContent = messages[i];
        messageLayer.style.opacity = "1";

        setTimeout(() => {
            messageLayer.style.opacity = "0";
            setTimeout(() => {
                i++;
                showNext();
            }, 2000);
        }, 3000);
    }

    showNext();
}

function showHomeBtn() {
    const home = document.getElementById("homeBtn");
    home.classList.remove("hidden");

    setTimeout(() => {
        home.classList.add("show");
    }, 100);
}
