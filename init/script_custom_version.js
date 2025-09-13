// Menu responsivo
document.getElementById("menu-toggle").addEventListener("click", () => {
  document.getElementById("menu").classList.toggle("show");
});

// Filtros de portfólio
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

// NOVA FUNÇÃO PARA FORMULÁRIO DE CONTATO
document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      // Captura os valores do formulário
      const nome = document.querySelector('input[name="nome"]').value;
      const email = document.querySelector('input[name="email"]').value;
      const assunto = document.querySelector('input[name="assunto"]').value;
      const mensagem = document.querySelector('textarea[name="mensagem"]').value;

      // Constrói o corpo do email
      const corpoEmail = `Nome: ${nome}\n\nEmail: ${email}\n\nMensagem:\n${mensagem}`;

      // Constrói a URL do mailto
      const mailtoLink = `mailto:victorcandidolopes1@gmail.com?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpoEmail)}`;

      // Abre o cliente de email
      window.location.href = mailtoLink;

      // Opcional: Limpa o formulário após o envio
      setTimeout(() => {
        contactForm.reset();
        alert('Cliente de email aberto! Verifique sua aplicação de email para finalizar o envio.');
      }, 1000);
    });
  }
});