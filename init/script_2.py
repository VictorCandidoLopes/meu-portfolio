# Agora vou criar uma versão usando EmailJS (mais profissional)

html_emailjs_version = '''<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Victor Candido - Desenvolvedor Front-End</title>
    <link rel="stylesheet" href="style.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&display=swap" rel="stylesheet">
    <!-- EmailJS SDK -->
    <script type="text/javascript" src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>
</head>
<body>
    <header>
        <nav>
            <div class="logo">
                <h2>Victor Dev</h2>
            </div>
            <ul class="menu" id="menu">
                <li><a href="#home">Início</a></li>
                <li><a href="#sobre">Sobre</a></li>
                <li><a href="#servicos">Serviços</a></li>
                <li><a href="#portfolio">Portfólio</a></li>
                <li><a href="#contato">Contato</a></li>
            </ul>
            <div class="menu-toggle" id="menu-toggle">☰</div>
        </nav>
    </header>

    <section id="home" class="hero">
        <div class="hero-content">
            <h1>Desenvolvedor Front-End com estilo gamer e foco em performance</h1>
            <p>Sou apaixonado por tecnologia, jogos e interfaces modernas. Busco oportunidades para aplicar minhas habilidades em projetos reais e criativos.</p>
            <a href="#portfolio" class="btn">Ver Projetos</a>
        </div>
    </section>

    <section id="sobre">
        <h2>Sobre Mim</h2>
        <p>Desenvolvedor apaixonado por criar experiências digitais inovadoras...</p>
    </section>

    <section id="servicos">
        <h2>Serviços</h2>
        <div class="servicos-grid">
            <div class="servico-card">
                <h3>Desenvolvimento Web</h3>
                <p>Sites responsivos e modernos</p>
            </div>
            <div class="servico-card">
                <h3>UI/UX Design</h3>
                <p>Interfaces intuitivas e atrativas</p>
            </div>
            <div class="servico-card">
                <h3>E-commerce</h3>
                <p>Lojas virtuais completas</p>
            </div>
        </div>
    </section>

    <section id="portfolio">
        <h2>Portfólio</h2>
        <p>Confira alguns dos trabalhos que desenvolvi com foco em design, tecnologia e experiência do usuário.</p>
        
        <div class="filtros">
            <button class="ativo" data-filter="todos">Todos</button>
            <button data-filter="web">Web</button>
            <button data-filter="mobile">Mobile</button>
            <button data-filter="design">Design</button>
        </div>

        <div class="grid-portfolios">
            <div class="card web">
                <img src="placeholder-project1.jpg" alt="Projeto 1">
                <h3>GameHub Community</h3>
                <p>Plataforma para comunidade gamer com layout responsivo e tema neon.</p>
                <a href="#" target="_blank">🔗 Ver projeto</a>
            </div>

            <div class="card web">
                <img src="placeholder-project2.jpg" alt="Projeto 2">
                <h3>TechStore</h3>
                <p>Site e-commerce com visual minimalista e foco em usabilidade.</p>
                <a href="#" target="_blank">🔗 Ver projeto</a>
            </div>

            <div class="card web">
                <img src="placeholder-project3.jpg" alt="Projeto 3">
                <h3>MusicSearch</h3>
                <p>Site de pesquisa de musicas.</p>
                <a href="#" target="_blank">🔗 Ver projeto</a>
            </div>

            <div class="card design">
                <video controls width="100%">
                    <source src="demo-video.mp4" type="video/mp4">
                    Vídeo hospedado no YouTube. Todos os direitos reservados à plataforma.
                </video>
                <h3>Demo Reel 2024</h3>
                <p>Compilação dos melhores projetos do ano.</p>
            </div>

            <div class="card mobile">
                <img src="placeholder-app1.jpg" alt="App 1">
                <h3>FutureApp</h3>
                <p>Aplicativo com interface futurista e navegação fluida.</p>
                <a href="#" target="_blank">🔗 Ver projeto</a>
            </div>

            <div class="card mobile">
                <img src="placeholder-app2.jpg" alt="App 2">
                <h3>HealthCalc</h3>
                <p>Calculadora médica mobile para análise de IMC com classificação e resultado.</p>
                <a href="#" target="_blank">🔗 Ver projeto</a>
            </div>

            <div class="card design">
                <img src="placeholder-dashboard.jpg" alt="Dashboard">
                <h3>Analytics Dashboard</h3>
                <p>Dashboard interativo com dados de audiência e engajamento em tempo real.</p>
                <a href="#" target="_blank">🔗 Ver projeto</a>
            </div>
        </div>
    </section>

    <section id="contato">
        <h2>Contato</h2>
        <!-- FORMULÁRIO COM EMAILJS -->
        <form id="contact-form">
            <input type="text" name="from_name" placeholder="Nome" required>
            <input type="email" name="from_email" placeholder="Email" required>
            <input type="text" name="subject" placeholder="Assunto" required>
            <textarea name="message" placeholder="Mensagem" required></textarea>
            <button type="submit">Enviar</button>
        </form>
        
        <!-- Mensagem de status -->
        <div id="status-message" style="margin-top: 1rem; padding: 0.5rem; border-radius: 5px; display: none;"></div>
    </section>

    <footer>
        <p>&copy; 2024 Victor Candido. Todos os direitos reservados.</p>
    </footer>

    <script src="script_emailjs.js"></script>
</body>
</html>'''

js_emailjs_version = '''// Inicializar EmailJS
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
});'''

# Salvando os arquivos da versão EmailJS
with open('index_emailjs_version.html', 'w', encoding='utf-8') as f:
    f.write(html_emailjs_version)

with open('script_emailjs.js', 'w', encoding='utf-8') as f:
    f.write(js_emailjs_version)

print("Arquivos da versão EmailJS criados!")
print("3. index_emailjs_version.html - Versão com EmailJS (mais profissional)")
print("4. script_emailjs.js - JavaScript com EmailJS")