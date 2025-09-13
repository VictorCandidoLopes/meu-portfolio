# Vou criar diferentes versões do formulário de contato modificado

# Versão 1: Usando mailto (mais simples)
html_mailto_version = '''<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Victor Candido - Desenvolvedor Front-End</title>
    <link rel="stylesheet" href="style.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&display=swap" rel="stylesheet">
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
        <!-- FORMULÁRIO MODIFICADO COM MAILTO -->
        <form action="mailto:victorcandidolopes1@gmail.com" method="post" enctype="text/plain" id="contact-form">
            <input type="text" name="nome" placeholder="Nome" required>
            <input type="email" name="email" placeholder="Email" required>
            <input type="text" name="assunto" placeholder="Assunto" required>
            <textarea name="mensagem" placeholder="Mensagem" required></textarea>
            <button type="submit">Enviar</button>
        </form>
    </section>

    <footer>
        <p>&copy; 2024 Victor Candido. Todos os direitos reservados.</p>
    </footer>

    <script src="script.js"></script>
</body>
</html>'''

# Salvando a versão 1
with open('index_mailto_version.html', 'w', encoding='utf-8') as f:
    f.write(html_mailto_version)

# Versão 2: JavaScript personalizado para construir o mailto dinamicamente
js_custom_version = '''// Menu responsivo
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
      const corpoEmail = `Nome: ${nome}\\n\\nEmail: ${email}\\n\\nMensagem:\\n${mensagem}`;
      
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
});'''

# Salvando o JavaScript customizado
with open('script_custom_version.js', 'w', encoding='utf-8') as f:
    f.write(js_custom_version)

print("Arquivos criados com sucesso!")
print("1. index_mailto_version.html - Versão com mailto direto no HTML")
print("2. script_custom_version.js - JavaScript personalizado para construir mailto dinamicamente")