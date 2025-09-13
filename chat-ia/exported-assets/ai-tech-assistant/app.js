// TechAI - Advanced Technical Assistant
class TechAI {
    constructor() {
        this.knowledgeAreas = [
            {
                id: "programming",
                name: "Programação",
                icon: "💻",
                topics: ["Python", "JavaScript", "Java", "C++", "Go", "Rust", "Algoritmos", "Estruturas de Dados"]
            },
            {
                id: "os",
                name: "Sistemas Operacionais",
                icon: "🖥️",
                topics: ["Linux", "Windows", "macOS", "Docker", "Virtualização", "Shell Scripting"]
            },
            {
                id: "cybersecurity", 
                name: "Cibersegurança",
                icon: "🔒",
                topics: ["OWASP Top 10", "Penetration Testing", "Criptografia", "Network Security", "Malware Analysis"]
            },
            {
                id: "networking",
                name: "Redes e Infraestrutura", 
                icon: "🌐",
                topics: ["TCP/IP", "DNS", "Load Balancers", "VPNs", "Firewalls", "Network Monitoring"]
            },
            {
                id: "databases",
                name: "Bancos de Dados",
                icon: "🗄️", 
                topics: ["SQL", "NoSQL", "PostgreSQL", "MongoDB", "Redis", "Database Design"]
            },
            {
                id: "cloud",
                name: "Cloud Computing",
                icon: "☁️",
                topics: ["AWS", "Azure", "GCP", "Serverless", "Microservices", "Infrastructure as Code"]
            },
            {
                id: "ai",
                name: "Inteligência Artificial", 
                icon: "🤖",
                topics: ["Machine Learning", "Deep Learning", "NLP", "Computer Vision", "MLOps"]
            },
            {
                id: "devops",
                name: "DevOps e Ferramentas",
                icon: "🛠️",
                topics: ["CI/CD", "Docker", "Kubernetes", "Jenkins", "GitLab", "Monitoring"]
            }
        ];

        this.quickSuggestions = [
            "Explique conceitos de programação",
            "Analise vulnerabilidades de segurança", 
            "Otimize este código",
            "Configurações de sistema",
            "Melhores práticas DevOps",
            "Arquitetura de microsserviços"
        ];

        this.predefinedResponses = {
            "python": "🐍 **Python - Linguagem de Alto Nível**\n\nPython é uma linguagem de programação poderosa e versátil:\n\n**Características principais:**\n• **Sintaxe limpa**: Fácil de ler e escrever\n• **Tipagem dinâmica**: Não precisa declarar tipos\n• **Interpretada**: Executada linha por linha\n• **Multiplataforma**: Roda em Windows, Linux, macOS\n\n**Exemplo - Fibonacci:**\n```python\ndef fibonacci(n):\n    if n <= 1:\n        return n\n    return fibonacci(n-1) + fibonacci(n-2)\n\n# Gerar sequência\nsequencia = [fibonacci(i) for i in range(10)]\nprint(f'Fibonacci: {sequencia}')\n```\n\n**Bibliotecas essenciais:**\n• **NumPy**: Computação científica\n• **Pandas**: Análise de dados\n• **Django/Flask**: Desenvolvimento web\n• **TensorFlow**: Machine learning",

            "segurança": "🔒 **OWASP Top 10 2021 - Vulnerabilidades Críticas**\n\n**Top 10 vulnerabilidades mais perigosas:**\n\n1. **🚫 Broken Access Control**\n   - Controle de acesso inadequado\n   - Usuários acessam recursos não autorizados\n\n2. **🔐 Cryptographic Failures** \n   - Falhas na criptografia\n   - Dados sensíveis expostos\n\n3. **💉 Injection**\n   - SQL, NoSQL, Command injection\n   - Dados maliciosos executados\n\n4. **🏗️ Insecure Design**\n   - Arquitetura insegura por design\n   - Falhas na modelagem de ameaças\n\n5. **⚙️ Security Misconfiguration**\n   - Configurações padrão inseguras\n   - Serviços desnecessários expostos\n\n**Exemplo de prevenção SQL Injection:**\n```python\n# ❌ VULNERÁVEL\nquery = f\"SELECT * FROM users WHERE id = {user_id}\"\n\n# ✅ SEGURO\nquery = \"SELECT * FROM users WHERE id = %s\"\ncursor.execute(query, (user_id,))\n```",

            "linux": "🐧 **Linux - Comandos Essenciais para Administração**\n\n**📁 Navegação e arquivos:**\n```bash\n# Listar arquivos detalhado\nls -la\n\n# Navegar diretórios\ncd /var/log\npwd\n\n# Buscar arquivos\nfind /home -name \"*.py\" -type f\nlocate filename\n\n# Permissões\nchmod 755 script.sh\nchown user:group file.txt\n```\n\n**⚡ Processos e sistema:**\n```bash\n# Processos em execução\nps aux | grep python\ntop -u username\nhtop\n\n# Matar processos\nkill -9 PID\npkill -f \"python script.py\"\n\n# Serviços\nsystemctl status nginx\nsudo systemctl restart apache2\njournalctl -u ssh.service\n```\n\n**🌐 Rede e monitoramento:**\n```bash\n# Conexões de rede\nnetstat -tuln\nss -tuln\nlsof -i :80\n\n# Uso do sistema\ndf -h\nfree -h\niostat 1 5\n```",

            "docker": "🐳 **Docker - Containerização Avançada**\n\n**Conceitos fundamentais:**\n• **Container**: Ambiente isolado e portável\n• **Image**: Template imutável para containers\n• **Dockerfile**: Instruções para construir images\n• **Registry**: Repositório de images (Docker Hub)\n\n**Dockerfile otimizado:**\n```dockerfile\n# Multi-stage build\nFROM node:16-alpine AS builder\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --only=production\n\nFROM node:16-alpine AS runtime\nRUN addgroup -g 1001 -S nodejs\nRUN adduser -S nextjs -u 1001\nWORKDIR /app\nCOPY --from=builder /app/node_modules ./node_modules\nCOPY . .\nUSER nextjs\nEXPOSE 3000\nCMD [\"npm\", \"start\"]\n```\n\n**Comandos essenciais:**\n```bash\n# Build e run\ndocker build -t myapp:latest .\ndocker run -d -p 3000:3000 --name myapp-container myapp\n\n# Gerenciamento\ndocker ps -a\ndocker logs -f container_name\ndocker exec -it container_name /bin/sh\n\n# Cleanup\ndocker system prune -a\ndocker volume prune\n```"
        };

        this.currentCategory = 'Geral';
        this.isAdvancedMode = true;
        this.isDevMode = false;
        this.detailLevel = 3;
        this.chatHistory = [];
        this.isProcessingMessage = false;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderKnowledgeAreas();
        this.renderQuickSuggestions();
        this.updateDetailSliderValue();
    }

    setupEventListeners() {
        // Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const sidebar = document.getElementById('sidebar');
        const mobileOverlay = document.getElementById('mobileOverlay');
        
        if (mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', (e) => {
                e.preventDefault();
                sidebar?.classList.toggle('open');
                mobileOverlay?.classList.toggle('active');
            });
        }

        if (mobileOverlay) {
            mobileOverlay.addEventListener('click', () => {
                sidebar?.classList.remove('open');
                mobileOverlay.classList.remove('active');
            });
        }

        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                this.toggleTheme();
            });
        }

        // Message input
        const messageInput = document.getElementById('messageInput');
        const sendBtn = document.getElementById('sendBtn');
        
        if (messageInput) {
            messageInput.addEventListener('input', () => {
                this.updateCharCount();
                this.autoResizeTextarea();
            });

            messageInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.sendMessage();
                }
            });
        }

        if (sendBtn) {
            sendBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.sendMessage();
            });
        }

        // Configuration toggles
        const advancedMode = document.getElementById('advancedMode');
        const devMode = document.getElementById('devMode');
        const detailLevel = document.getElementById('detailLevel');

        if (advancedMode) {
            advancedMode.addEventListener('change', (e) => {
                this.isAdvancedMode = e.target.checked;
            });
        }

        if (devMode) {
            devMode.addEventListener('change', (e) => {
                this.isDevMode = e.target.checked;
            });
        }

        if (detailLevel) {
            detailLevel.addEventListener('input', (e) => {
                this.detailLevel = parseInt(e.target.value);
                this.updateDetailSliderValue();
            });
        }

        // Clear chat
        const clearChat = document.getElementById('clearChat');
        if (clearChat) {
            clearChat.addEventListener('click', (e) => {
                e.preventDefault();
                this.clearChat();
            });
        }
    }

    renderKnowledgeAreas() {
        const container = document.getElementById('knowledgeAreas');
        if (!container) return;

        container.innerHTML = this.knowledgeAreas.map(area => `
            <div class="knowledge-area" data-area="${area.id}">
                <div class="knowledge-area-icon">${area.icon}</div>
                <div class="knowledge-area-info">
                    <div class="knowledge-area-name">${area.name}</div>
                    <div class="knowledge-area-count">${area.topics.length} tópicos</div>
                </div>
            </div>
        `).join('');

        // Add click event listeners
        container.querySelectorAll('.knowledge-area').forEach(area => {
            area.addEventListener('click', (e) => {
                e.preventDefault();
                const areaId = area.dataset.area;
                this.selectKnowledgeArea(areaId);
            });
        });
    }

    renderQuickSuggestions() {
        const container = document.getElementById('suggestionsGrid');
        if (!container) return;

        container.innerHTML = this.quickSuggestions.map((suggestion, index) => `
            <button class="suggestion-btn" data-suggestion="${suggestion}" data-index="${index}">
                ${suggestion}
            </button>
        `).join('');

        // Add click event listeners
        container.querySelectorAll('.suggestion-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                if (!this.isProcessingMessage) {
                    const suggestion = btn.dataset.suggestion;
                    this.handleSuggestion(suggestion);
                }
            });
        });
    }

    selectKnowledgeArea(areaId) {
        // Remove active class from all areas
        document.querySelectorAll('.knowledge-area').forEach(area => {
            area.classList.remove('active');
        });

        // Add active class to selected area
        const selectedArea = document.querySelector(`[data-area="${areaId}"]`);
        if (selectedArea) {
            selectedArea.classList.add('active');
        }

        // Update current category
        const area = this.knowledgeAreas.find(a => a.id === areaId);
        if (area) {
            this.currentCategory = area.name;
            
            const currentCategoryEl = document.getElementById('currentCategory');
            if (currentCategoryEl) {
                currentCategoryEl.textContent = this.currentCategory;
            }

            // Send welcome message for the area
            this.sendAreaWelcomeMessage(area);
        }
    }

    sendAreaWelcomeMessage(area) {
        if (!area || this.isProcessingMessage) return;

        const welcomeMessage = `🎯 **Área selecionada: ${area.name} ${area.icon}**\n\nEstou especializado em ajudar com:\n\n${area.topics.map(topic => `• ${topic}`).join('\n')}\n\n**Como posso ajudá-lo hoje?** Digite sua pergunta ou dúvida técnica!`;
        
        this.addMessage(welcomeMessage, 'ai');
    }

    handleSuggestion(suggestion) {
        if (this.isProcessingMessage) return;
        
        const messageInput = document.getElementById('messageInput');
        if (messageInput) {
            messageInput.value = suggestion;
            this.sendMessage();
        }
    }

    sendMessage() {
        if (this.isProcessingMessage) return;
        
        const messageInput = document.getElementById('messageInput');
        const message = messageInput?.value.trim();
        
        if (!message) return;

        this.isProcessingMessage = true;

        // Add user message
        this.addMessage(message, 'user');
        
        // Clear input
        messageInput.value = '';
        this.updateCharCount();
        this.autoResizeTextarea();

        // Show typing indicator
        this.showTypingIndicator();

        // Generate AI response with realistic delay
        setTimeout(() => {
            this.hideTypingIndicator();
            const response = this.generateResponse(message);
            this.addMessage(response, 'ai');
            this.isProcessingMessage = false;
        }, 1500 + Math.random() * 1500);
    }

    generateResponse(userMessage) {
        const message = userMessage.toLowerCase();
        
        // Check for specific topics
        if (message.includes('python') || message.includes('programação')) {
            return this.predefinedResponses.python;
        }
        
        if (message.includes('segurança') || message.includes('owasp') || message.includes('vulnerabilidade')) {
            return this.predefinedResponses.segurança;
        }
        
        if (message.includes('linux') || message.includes('comando') || message.includes('shell')) {
            return this.predefinedResponses.linux;
        }
        
        if (message.includes('docker') || message.includes('container')) {
            return this.predefinedResponses.docker;
        }
        
        // Generate contextual response based on current category
        return this.generateContextualResponse(userMessage);
    }

    generateContextualResponse(userMessage) {
        const responses = [
            `🚀 **Resposta Técnica Avançada**\n\nAnalisando sua pergunta: "${userMessage}"\n\n**Minha recomendação:**\n\n• Esta é uma excelente pergunta técnica que envolve múltiplos aspectos\n• Baseado no contexto atual (${this.currentCategory}), posso fornecer insights detalhados\n• Vou abordar tanto a teoria quanto implementações práticas\n\n**Exemplo de código:**\n```javascript\n// Implementação técnica relevante\nconst solution = {\n    approach: 'best-practices',\n    scalability: 'high',\n    security: 'enterprise-grade'\n};\n\nconsole.log('Solução implementada com sucesso!');\n```\n\n**Próximos passos:**\n1. Implementar solução proposta\n2. Realizar testes abrangentes\n3. Monitorar performance\n\nPrecisa de mais detalhes em algum ponto específico?`,

            `⚡ **Análise Técnica Completa**\n\nSua pergunta toca em pontos fundamentais da área de ${this.currentCategory}.\n\n**Fatores importantes a considerar:**\n\n🔧 **Aspecto Técnico:**\n• Performance e otimização\n• Escalabilidade horizontal\n• Padrões de arquitetura\n\n🛡️ **Segurança:**\n• Validação de entrada\n• Criptografia de dados\n• Controle de acesso\n\n📊 **Monitoramento:**\n• Métricas de performance\n• Logging estruturado\n• Alertas proativos\n\n**Implementação recomendada:**\n```bash\n# Comando exemplo\nsudo systemctl enable secure-service\njournalctl -f -u secure-service\n```\n\nEsta abordagem garante robustez e confiabilidade. Quer que eu detalhe algum aspecto específico?`,

            `🎯 **Solução Arquitetural**\n\nExcelente pergunta! Vou apresentar uma abordagem estruturada para ${this.currentCategory}:\n\n**1. Análise do Problema**\n• Identificação dos requisitos core\n• Mapeamento de dependências\n• Avaliação de constraints\n\n**2. Design da Solução**\n• Arquitetura modular\n• Separação de responsabilidades\n• Patterns estabelecidos\n\n**3. Implementação**\n```python\nclass TechnicalSolution:\n    def __init__(self, requirements):\n        self.requirements = requirements\n        self.components = []\n    \n    def implement(self):\n        return self.optimize_performance()\n    \n    def optimize_performance(self):\n        # Implementação otimizada\n        return \"Solution deployed successfully\"\n```\n\n**4. Validação**\n• Testes unitários e integração\n• Performance benchmarks\n• Security audit\n\nEsta metodologia garante entregas de alta qualidade. Precisa de ajuda com implementação específica?`
        ];

        return responses[Math.floor(Math.random() * responses.length)];
    }

    addMessage(text, type) {
        const messagesContainer = document.getElementById('messagesContainer');
        if (!messagesContainer) return;

        // Remove welcome message if it exists
        const welcomeMessage = messagesContainer.querySelector('.welcome-message');
        if (welcomeMessage) {
            welcomeMessage.remove();
        }

        const messageEl = document.createElement('div');
        messageEl.className = `message ${type}`;
        
        const avatar = type === 'user' ? '👤' : '🤖';
        const time = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
        
        messageEl.innerHTML = `
            <div class="message-avatar">${avatar}</div>
            <div class="message-content">
                <div class="message-text">${this.formatMessage(text)}</div>
                <div class="message-time">${time}</div>
            </div>
        `;

        messagesContainer.appendChild(messageEl);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;

        // Add to history
        this.chatHistory.push({ text, type, time });
    }

    formatMessage(text) {
        // Convert markdown-style formatting
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/```(\w+)?\n?([\s\S]*?)```/g, '<pre><code>$2</code></pre>')
            .replace(/`([^`]+)`/g, '<code>$1</code>')
            .replace(/\n/g, '<br>');
    }

    showTypingIndicator() {
        const messagesContainer = document.getElementById('messagesContainer');
        if (!messagesContainer) return;

        // Remove any existing typing indicator
        const existingTyping = messagesContainer.querySelector('.typing-message');
        if (existingTyping) {
            existingTyping.remove();
        }

        const typingEl = document.createElement('div');
        typingEl.className = 'message ai typing-message';
        typingEl.innerHTML = `
            <div class="message-avatar">🤖</div>
            <div class="message-content">
                <div class="typing-indicator">
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                </div>
            </div>
        `;

        messagesContainer.appendChild(typingEl);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    hideTypingIndicator() {
        const typingMessage = document.querySelector('.typing-message');
        if (typingMessage) {
            typingMessage.remove();
        }
    }

    clearChat() {
        const messagesContainer = document.getElementById('messagesContainer');
        if (!messagesContainer) return;

        messagesContainer.innerHTML = `
            <div class="welcome-message">
                <div class="welcome-content">
                    <h3>🚀 Chat limpo com sucesso!</h3>
                    <p>Pronto para uma nova conversa técnica. Como posso ajudá-lo?</p>
                </div>
            </div>
        `;

        this.chatHistory = [];
        this.isProcessingMessage = false;
    }

    updateCharCount() {
        const messageInput = document.getElementById('messageInput');
        const charCount = document.getElementById('charCount');
        
        if (messageInput && charCount) {
            const count = messageInput.value.length;
            charCount.textContent = `${count}/2000`;
            
            if (count > 1800) {
                charCount.style.color = '#ff4444';
            } else {
                charCount.style.color = 'rgba(255, 255, 255, 0.5)';
            }
        }
    }

    updateDetailSliderValue() {
        const slider = document.getElementById('detailLevel');
        const valueDisplay = document.querySelector('.slider-value');
        
        if (slider && valueDisplay) {
            const value = slider.value;
            valueDisplay.textContent = `${value}/5`;
            
            // Add visual feedback
            const percentage = ((value - 1) / 4) * 100;
            slider.style.background = `linear-gradient(to right, #00d2ff 0%, #8a2be2 ${percentage}%, rgba(255,255,255,0.2) ${percentage}%, rgba(255,255,255,0.2) 100%)`;
        }
    }

    autoResizeTextarea() {
        const textarea = document.getElementById('messageInput');
        if (!textarea) return;

        textarea.style.height = 'auto';
        const scrollHeight = Math.min(textarea.scrollHeight, 120);
        textarea.style.height = scrollHeight + 'px';
    }

    toggleTheme() {
        const body = document.body;
        const themeToggle = document.getElementById('themeToggle');
        
        if (body.dataset.colorScheme === 'light') {
            body.dataset.colorScheme = 'dark';
            if (themeToggle) themeToggle.textContent = '🌙';
        } else {
            body.dataset.colorScheme = 'light';
            if (themeToggle) themeToggle.textContent = '☀️';
        }
    }
}

// Initialize TechAI when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.techAI = new TechAI();
    
    // Add some startup messages with delay to prevent duplication
    setTimeout(() => {
        if (window.techAI && !window.techAI.isProcessingMessage) {
            window.techAI.addMessage('🚀 TechAI inicializado com sucesso!', 'ai');
        }
    }, 800);
    
    setTimeout(() => {
        if (window.techAI && !window.techAI.isProcessingMessage) {
            window.techAI.addMessage('✅ Todos os módulos técnicos carregados. Sistema pronto para consultas avançadas sem limitações.', 'ai');
        }
    }, 2000);
});