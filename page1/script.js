function goNext() {
  window.location.href = "../page2/page2.html";
}

const heartsContainer = document.querySelector(".hearts");

setInterval(() => {
  const heart = document.createElement("div");
  heart.classList.add("heart");

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 6 + Math.random() * 4 + "s";
  heart.style.opacity = Math.random() * 0.3 + 0.3;
  heart.style.transform = "rotate(45deg) scale(" + (0.7 + Math.random() * 0.6) + ")";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 12000);
}, 500);
