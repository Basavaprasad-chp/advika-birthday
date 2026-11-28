
const surpriseBtn = document.getElementById("surpriseBtn");
const surprise = document.getElementById("surprise");

surpriseBtn.addEventListener("click", () => {
  surprise.classList.remove("hidden");

  surprise.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

  surpriseBtn.textContent = "Your surprise is here ❤️";
  surpriseBtn.disabled = true;
});

// Create floating stars
function createStar() {
  const star = document.createElement("div");

  star.textContent = "✦";
  star.style.position = "fixed";
  star.style.left = Math.random() * 100 + "vw";
  star.style.bottom = "-20px";
  star.style.color = "#d9c4ff";
  star.style.pointerEvents = "none";
  star.style.zIndex = "5";
  star.style.fontSize = "14px";
  star.style.transition = "transform 5s linear, opacity 5s";

  document.body.appendChild(star);

  requestAnimationFrame(() => {
    star.style.transform = "translateY(-100vh)";
    star.style.opacity = "0";
  });

  setTimeout(() => star.remove(), 5000);
}

setInterval(createStar, 800);
