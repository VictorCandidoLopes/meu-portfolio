// Menu responsivo
document.getElementById("menu-toggle").addEventListener("click", () => {
  document.getElementById("menu").classList.toggle("show");
});

// Formulário    
document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Mensagem enviada com sucesso!");
});


const buttons = document.querySelectorAll('.filtros button');
const cards = document.querySelectorAll('.card');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.filtros .ativo').classList.remove('ativo');
    btn.classList.add('ativo');

    const filtro = btn.getAttribute('data-filter');

    cards.forEach(card => {
      if (filtro === 'todos' || card.classList.contains(filtro)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});
