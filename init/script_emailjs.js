// Inicializar EmailJS
(function() {
    // SUBSTITUA 'YOUR_PUBLIC_KEY' pela sua chave pública do EmailJS
    emailjs.init({
        publicKey: 'YOUR_PUBLIC_KEY', // Você precisa criar uma conta no EmailJS e colocar sua chave aqui
    });
})();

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

// FORMULÁRIO DE CONTATO COM EMAILJS
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    const statusMessage = document.getElementById('status-message');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Mostrar mensagem de carregamento
        showMessage('Enviando mensagem...', 'info');

        // Parâmetros do template (você precisa configurar no EmailJS)
        const templateParams = {
            from_name: contactForm.from_name.value,
            from_email: contactForm.from_email.value,
            subject: contactForm.subject.value,
            message: contactForm.message.value,
            to_email: 'victorcandidolopes1@gmail.com'
        };

        // Enviar email usando EmailJS
        // SUBSTITUA 'YOUR_SERVICE_ID' e 'YOUR_TEMPLATE_ID' pelos seus IDs do EmailJS
        emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
            .then(function(response) {
                console.log('SUCCESS!', response.status, response.text);
                showMessage('Mensagem enviada com sucesso!', 'success');
                contactForm.reset();
            }, function(error) {
                console.log('FAILED...', error);
                showMessage('Erro ao enviar mensagem. Tente novamente.', 'error');
            });
    });

    function showMessage(message, type) {
        statusMessage.textContent = message;
        statusMessage.style.display = 'block';

        // Remover classes anteriores
        statusMessage.className = '';

        // Adicionar classe baseada no tipo
        if (type === 'success') {
            statusMessage.style.backgroundColor = '#4caf50';
            statusMessage.style.color = 'white';
        } else if (type === 'error') {
            statusMessage.style.backgroundColor = '#f44336';
            statusMessage.style.color = 'white';
        } else {
            statusMessage.style.backgroundColor = '#2196f3';
            statusMessage.style.color = 'white';
        }

        // Esconder mensagem após 5 segundos
        if (type !== 'info') {
            setTimeout(() => {
                statusMessage.style.display = 'none';
            }, 5000);
        }
    }
});