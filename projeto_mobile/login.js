const fakeDB = {
  "victor": "123456",
  "ana": "valorant",
  "lucas": "elden123"
};

document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const usuario = document.getElementById("usuario").value.trim().toLowerCase();
  const senha = document.getElementById("senha").value;

  if (fakeDB[usuario] && fakeDB[usuario] === senha) {
    localStorage.setItem("usuarioLogado", usuario);
    window.location.href = "gamematch.html"; // ✅ redireciona para Game Math
  } else {
    alert("❌ Usuário ou senha incorretos.");
  }
});
