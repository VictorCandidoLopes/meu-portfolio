document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.textContent = "✅ Conectado!";
    btn.style.backgroundColor = "#00ffcc";
    btn.style.color = "#0d0d0d";
  });
});
