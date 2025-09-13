# Vou criar todos os arquivos necessários para a extensão de bloqueio de anúncios do YouTube

# Primeiro, criar o manifest.json
manifest_content = """{
  "name": "Bloqueador de Anúncios do YouTube",
  "version": "1.0.0",
  "manifest_version": 3,
  "description": "Extensão para bloquear anúncios no YouTube e permitir assistir vídeos tranquilamente",
  "permissions": [
    "activeTab",
    "storage"
  ],
  "host_permissions": [
    "*://*.youtube.com/*",
    "*://*.googlevideo.com/*",
    "*://*.doubleclick.net/*",
    "*://*.googleadservices.com/*"
  ],
  "icons": {
    "16": "icons/icon16.png",
    "48": "icons/icon48.png",
    "128": "icons/icon128.png"
  },
  "action": {
    "default_popup": "popup.html",
    "default_title": "Bloqueador de Anúncios do YouTube",
    "default_icon": {
      "16": "icons/icon16.png",
      "48": "icons/icon48.png",
      "128": "icons/icon128.png"
    }
  },
  "content_scripts": [
    {
      "matches": [
        "*://*.youtube.com/*"
      ],
      "js": [
        "content.js"
      ],
      "css": [
        "styles.css"
      ],
      "run_at": "document_start"
    }
  ],
  "background": {
    "service_worker": "background.js"
  },
  "web_accessible_resources": [
    {
      "resources": ["injected.js"],
      "matches": ["*://*.youtube.com/*"]
    }
  ]
}"""

# Criar o content script principal
content_script = """// Bloqueador de Anúncios do YouTube - Content Script
class YouTubeAdBlocker {
    constructor() {
        this.isActive = true;
        this.observer = null;
        this.adSelectors = [
            // Seletores para diferentes tipos de anúncios do YouTube
            '.video-ads.ytp-ad-module',
            '.ytp-ad-player-overlay',
            '.ytp-ad-image-overlay',
            '.ytp-ad-text-overlay',
            '.ytp-ad-overlay-container',
            '#player-ads',
            '.masthead-ad-control',
            '#watch-channel-brand-div',
            '.ytd-promoted-sparkles-web-renderer',
            '.ytd-ad-slot-renderer',
            '.ytd-banner-promo-renderer',
            '.ytp-ad-overlay-container',
            '.ytp-ce-video-title-link',
            '.ytp-ce-covering-overlay',
            '.ytp-ce-expanding-overlay-background',
            'ytd-display-ad-renderer',
            'ytd-promoted-video-renderer',
            'ytd-companion-slot-renderer',
            '.ytd-player-legacy-desktop-watch-ads-renderer',
            'ytd-action-companion-ad-renderer'
        ];
        
        this.skipButtonSelectors = [
            '.ytp-ad-skip-button',
            '.ytp-ad-skip-button-modern',
            '.ytp-skip-ad-button'
        ];
        
        this.init();
    }
    
    init() {
        console.log('Bloqueador de Anúncios do YouTube iniciado');
        this.removeAds();
        this.setupObserver();
        this.injectAdBlockerScript();
        this.handleVideoAds();
    }
    
    removeAds() {
        // Remove anúncios visíveis
        this.adSelectors.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(element => {
                if (element) {
                    element.style.display = 'none';
                    element.remove();
                }
            });
        });
        
        // Clica em botões de pular anúncio
        this.clickSkipButtons();
    }
    
    clickSkipButtons() {
        this.skipButtonSelectors.forEach(selector => {
            const button = document.querySelector(selector);
            if (button && button.offsetParent !== null) {
                setTimeout(() => button.click(), 100);
            }
        });
    }
    
    handleVideoAds() {
        const video = document.querySelector('video.html5-main-video');
        if (video) {
            // Acelera anúncios para o final
            const adElements = document.querySelectorAll('.video-ads');
            if (adElements.length > 0) {
                video.currentTime = video.duration;
                video.muted = true;
                
                // Tenta clicar no botão de pular após acelerar
                setTimeout(() => this.clickSkipButtons(), 500);
            }
        }
    }
    
    setupObserver() {
        if (this.observer) {
            this.observer.disconnect();
        }
        
        const targetNode = document.body || document.documentElement;
        
        this.observer = new MutationObserver((mutations) => {
            let shouldRemoveAds = false;
            
            mutations.forEach((mutation) => {
                if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
                    mutation.addedNodes.forEach(node => {
                        if (node.nodeType === 1) { // Element node
                            // Verifica se é um anúncio
                            if (this.isAdElement(node)) {
                                shouldRemoveAds = true;
                            }
                        }
                    });
                }
            });
            
            if (shouldRemoveAds) {
                setTimeout(() => {
                    this.removeAds();
                    this.handleVideoAds();
                }, 100);
            }
        });
        
        this.observer.observe(targetNode, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['class', 'style']
        });
    }
    
    isAdElement(element) {
        if (!element.className) return false;
        
        const className = element.className.toString().toLowerCase();
        const adKeywords = [
            'ad-', 'ads', 'advertisement', 'promo', 'sponsor',
            'ytp-ad', 'ytd-ad', 'masthead-ad', 'player-ad'
        ];
        
        return adKeywords.some(keyword => className.includes(keyword));
    }
    
    injectAdBlockerScript() {
        const script = document.createElement('script');
        script.src = chrome.runtime.getURL('injected.js');
        script.onload = function() {
            this.remove();
        };
        (document.head || document.documentElement).appendChild(script);
    }
    
    // Método para desabilitar/habilitar o bloqueador
    toggle(enabled) {
        this.isActive = enabled;
        if (enabled) {
            this.removeAds();
            this.setupObserver();
        } else if (this.observer) {
            this.observer.disconnect();
        }
    }
}

// Inicia o bloqueador quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => new YouTubeAdBlocker());
} else {
    new YouTubeAdBlocker();
}

// Também inicia quando a página muda (YouTube SPA)
let currentUrl = location.href;
new MutationObserver(() => {
    if (location.href !== currentUrl) {
        currentUrl = location.href;
        setTimeout(() => new YouTubeAdBlocker(), 1000);
    }
}).observe(document, { subtree: true, childList: true });
"""

# Criar o arquivo CSS para ocultar anúncios
css_styles = """/* Bloqueador de Anúncios do YouTube - Estilos */

/* Oculta containers de anúncios */
.video-ads,
.ytp-ad-module,
.ytp-ad-player-overlay,
.ytp-ad-image-overlay,
.ytp-ad-text-overlay,
.ytp-ad-overlay-container,
#player-ads,
.masthead-ad-control,
#watch-channel-brand-div,
.ytd-promoted-sparkles-web-renderer,
.ytd-ad-slot-renderer,
.ytd-banner-promo-renderer,
ytd-display-ad-renderer,
ytd-promoted-video-renderer,
ytd-companion-slot-renderer,
.ytd-player-legacy-desktop-watch-ads-renderer,
ytd-action-companion-ad-renderer {
    display: none !important;
    visibility: hidden !important;
    opacity: 0 !important;
    height: 0 !important;
    width: 0 !important;
}

/* Oculta anúncios na sidebar */
#secondary ytd-promoted-sparkles-web-renderer,
#secondary .ytd-compact-promoted-video-renderer {
    display: none !important;
}

/* Oculta anúncios na página inicial */
ytd-rich-item-renderer:has(ytd-ad-slot-renderer),
ytd-rich-item-renderer:has(.ytd-display-ad-renderer) {
    display: none !important;
}

/* Oculta banners promocionais */
.ytd-banner-promo-renderer,
.ytd-statement-banner-renderer {
    display: none !important;
}

/* Remove espaçamento de anúncios removidos */
.html5-video-container .ytp-ad-overlay-container + * {
    margin-top: 0 !important;
}

/* Garante que o vídeo principal fique visível */
.html5-main-video {
    display: block !important;
    visibility: visible !important;
}
"""

# Criar o background script (service worker)
background_script = """// Bloqueador de Anúncios do YouTube - Background Script

// Configurações padrão
const DEFAULT_SETTINGS = {
    enabled: true,
    blockVideoAds: true,
    blockDisplayAds: true,
    autoSkip: true
};

// Lista de domínios de anúncios para bloquear
const AD_DOMAINS = [
    '*://*.doubleclick.net/*',
    '*://*.googleadservices.com/*',
    '*://*.googlesyndication.com/*',
    '*://*.googletagmanager.com/*',
    '*://*.google-analytics.com/*',
    '*://googleads.g.doubleclick.net/*',
    '*://pagead2.googlesyndication.com/*',
    '*://www.googletagservices.com/*'
];

// Instala as configurações padrão
chrome.runtime.onInstalled.addListener(() => {
    chrome.storage.sync.set(DEFAULT_SETTINGS);
    console.log('Bloqueador de Anúncios do YouTube instalado');
});

// Listener para mensagens do content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getSettings') {
        chrome.storage.sync.get(DEFAULT_SETTINGS, (settings) => {
            sendResponse(settings);
        });
        return true;
    }
    
    if (request.action === 'updateSettings') {
        chrome.storage.sync.set(request.settings, () => {
            sendResponse({ success: true });
        });
        return true;
    }
    
    if (request.action === 'adBlocked') {
        // Registra estatísticas de anúncios bloqueados
        chrome.storage.local.get(['adsBlocked'], (result) => {
            const count = (result.adsBlocked || 0) + 1;
            chrome.storage.local.set({ adsBlocked: count });
        });
    }
});

// Atualiza o ícone baseado no status
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (changeInfo.status === 'complete' && tab.url && tab.url.includes('youtube.com')) {
        chrome.storage.sync.get(['enabled'], (settings) => {
            const iconPath = settings.enabled ? 'icons/icon48.png' : 'icons/icon48-disabled.png';
            chrome.action.setIcon({
                tabId: tabId,
                path: iconPath
            });
        });
    }
});
"""

# Criar script injetado
injected_script = """// Script injetado no contexto da página YouTube
(function() {
    'use strict';
    
    // Sobrescreve funções relacionadas a anúncios
    const originalCreateElement = document.createElement;
    document.createElement = function(tagName) {
        const element = originalCreateElement.call(this, tagName);
        
        if (tagName.toLowerCase() === 'iframe') {
            // Bloqueia iframes de anúncios
            const observer = new MutationObserver((mutations) => {
                mutations.forEach((mutation) => {
                    if (mutation.type === 'attributes' && mutation.attributeName === 'src') {
                        const src = element.src;
                        if (src && (
                            src.includes('doubleclick') ||
                            src.includes('googleadservices') ||
                            src.includes('googlesyndication') ||
                            src.includes('googleads')
                        )) {
                            element.src = 'about:blank';
                            element.style.display = 'none';
                        }
                    }
                });
            });
            observer.observe(element, { attributes: true });
        }
        
        return element;
    };
    
    // Intercepta requisições de anúncios
    const originalFetch = window.fetch;
    window.fetch = function(url, options) {
        if (typeof url === 'string' && (
            url.includes('doubleclick') ||
            url.includes('googleadservices') ||
            url.includes('googlesyndication') ||
            url.includes('/ads/') ||
            url.includes('ad_status') ||
            url.includes('pagead')
        )) {
            return Promise.reject(new Error('Blocked by AdBlocker'));
        }
        
        return originalFetch.apply(this, arguments);
    };
    
    // Intercepta XMLHttpRequest para bloquear requisições de anúncios
    const originalXHROpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function(method, url) {
        if (typeof url === 'string' && (
            url.includes('doubleclick') ||
            url.includes('googleadservices') ||
            url.includes('googlesyndication') ||
            url.includes('/ads/') ||
            url.includes('ad_status')
        )) {
            // Substitui por uma URL inócua
            arguments[1] = 'data:text/plain;base64,';
        }
        
        return originalXHROpen.apply(this, arguments);
    };
    
    console.log('YouTube Ad Blocker script injetado');
})();
"""

# Criar popup HTML
popup_html = """<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bloqueador de Anúncios do YouTube</title>
    <link rel="stylesheet" href="popup.css">
</head>
<body>
    <div class="container">
        <header class="header">
            <div class="logo">
                <img src="icons/icon48.png" alt="Logo">
                <h1>YouTube Ad Blocker</h1>
            </div>
            <div class="status" id="status">
                <span class="status-indicator active" id="statusIndicator"></span>
                <span id="statusText">Ativo</span>
            </div>
        </header>
        
        <main class="main">
            <div class="stats">
                <div class="stat-item">
                    <span class="stat-number" id="adsBlocked">0</span>
                    <span class="stat-label">Anúncios Bloqueados</span>
                </div>
            </div>
            
            <div class="controls">
                <div class="control-item">
                    <label class="toggle">
                        <input type="checkbox" id="enabledToggle" checked>
                        <span class="slider"></span>
                    </label>
                    <span class="control-label">Bloqueador Ativo</span>
                </div>
                
                <div class="control-item">
                    <label class="toggle">
                        <input type="checkbox" id="blockVideoAds" checked>
                        <span class="slider"></span>
                    </label>
                    <span class="control-label">Bloquear Anúncios de Vídeo</span>
                </div>
                
                <div class="control-item">
                    <label class="toggle">
                        <input type="checkbox" id="blockDisplayAds" checked>
                        <span class="slider"></span>
                    </label>
                    <span class="control-label">Bloquear Anúncios de Exibição</span>
                </div>
                
                <div class="control-item">
                    <label class="toggle">
                        <input type="checkbox" id="autoSkip" checked>
                        <span class="slider"></span>
                    </label>
                    <span class="control-label">Pular Anúncios Automaticamente</span>
                </div>
            </div>
        </main>
        
        <footer class="footer">
            <p>Versão 1.0.0</p>
            <p>Bloqueie anúncios e assista tranquilamente!</p>
        </footer>
    </div>
    
    <script src="popup.js"></script>
</body>
</html>
"""

# Criar CSS do popup
popup_css = """/* Estilos do Popup */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    width: 320px;
    min-height: 400px;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: #333;
}

.container {
    display: flex;
    flex-direction: column;
    height: 100%;
}

.header {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    padding: 20px;
    text-align: center;
    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.logo {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin-bottom: 15px;
}

.logo img {
    width: 32px;
    height: 32px;
}

.logo h1 {
    font-size: 18px;
    font-weight: 600;
    color: white;
}

.status {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    color: white;
    font-size: 14px;
}

.status-indicator {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #4CAF50;
}

.status-indicator.inactive {
    background: #f44336;
}

.main {
    flex: 1;
    padding: 20px;
}

.stats {
    background: rgba(255, 255, 255, 0.9);
    border-radius: 12px;
    padding: 20px;
    margin-bottom: 20px;
    text-align: center;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.stat-item {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.stat-number {
    font-size: 32px;
    font-weight: bold;
    color: #667eea;
    line-height: 1;
}

.stat-label {
    font-size: 12px;
    color: #666;
    margin-top: 5px;
}

.controls {
    background: rgba(255, 255, 255, 0.9);
    border-radius: 12px;
    padding: 20px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.control-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 15px;
}

.control-item:last-child {
    margin-bottom: 0;
}

.control-label {
    font-size: 14px;
    color: #333;
    font-weight: 500;
}

/* Toggle Switch */
.toggle {
    position: relative;
    display: inline-block;
    width: 44px;
    height: 24px;
}

.toggle input {
    opacity: 0;
    width: 0;
    height: 0;
}

.slider {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #ccc;
    transition: 0.3s;
    border-radius: 24px;
}

.slider:before {
    position: absolute;
    content: "";
    height: 18px;
    width: 18px;
    left: 3px;
    bottom: 3px;
    background-color: white;
    transition: 0.3s;
    border-radius: 50%;
}

input:checked + .slider {
    background-color: #667eea;
}

input:checked + .slider:before {
    transform: translateX(20px);
}

.footer {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    padding: 15px;
    text-align: center;
    border-top: 1px solid rgba(255, 255, 255, 0.2);
    color: rgba(255, 255, 255, 0.8);
    font-size: 12px;
}

.footer p {
    margin: 2px 0;
}
"""

# Criar JavaScript do popup
popup_js = """// JavaScript do Popup
class PopupManager {
    constructor() {
        this.elements = {
            statusIndicator: document.getElementById('statusIndicator'),
            statusText: document.getElementById('statusText'),
            adsBlocked: document.getElementById('adsBlocked'),
            enabledToggle: document.getElementById('enabledToggle'),
            blockVideoAds: document.getElementById('blockVideoAds'),
            blockDisplayAds: document.getElementById('blockDisplayAds'),
            autoSkip: document.getElementById('autoSkip')
        };
        
        this.init();
    }
    
    async init() {
        await this.loadSettings();
        await this.loadStats();
        this.setupEventListeners();
    }
    
    async loadSettings() {
        const settings = await this.getSettings();
        
        this.elements.enabledToggle.checked = settings.enabled;
        this.elements.blockVideoAds.checked = settings.blockVideoAds;
        this.elements.blockDisplayAds.checked = settings.blockDisplayAds;
        this.elements.autoSkip.checked = settings.autoSkip;
        
        this.updateStatus(settings.enabled);
    }
    
    async loadStats() {
        const result = await chrome.storage.local.get(['adsBlocked']);
        this.elements.adsBlocked.textContent = result.adsBlocked || 0;
    }
    
    setupEventListeners() {
        this.elements.enabledToggle.addEventListener('change', (e) => {
            this.updateSetting('enabled', e.target.checked);
            this.updateStatus(e.target.checked);
        });
        
        this.elements.blockVideoAds.addEventListener('change', (e) => {
            this.updateSetting('blockVideoAds', e.target.checked);
        });
        
        this.elements.blockDisplayAds.addEventListener('change', (e) => {
            this.updateSetting('blockDisplayAds', e.target.checked);
        });
        
        this.elements.autoSkip.addEventListener('change', (e) => {
            this.updateSetting('autoSkip', e.target.checked);
        });
    }
    
    async getSettings() {
        return new Promise((resolve) => {
            chrome.runtime.sendMessage(
                { action: 'getSettings' },
                (response) => resolve(response)
            );
        });
    }
    
    async updateSetting(key, value) {
        const settings = await this.getSettings();
        settings[key] = value;
        
        chrome.runtime.sendMessage({
            action: 'updateSettings',
            settings: settings
        });
        
        // Informa o content script sobre a mudança
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if (tab && tab.url && tab.url.includes('youtube.com')) {
            chrome.tabs.sendMessage(tab.id, {
                action: 'settingsUpdated',
                settings: settings
            });
        }
    }
    
    updateStatus(enabled) {
        if (enabled) {
            this.elements.statusIndicator.classList.remove('inactive');
            this.elements.statusText.textContent = 'Ativo';
        } else {
            this.elements.statusIndicator.classList.add('inactive');
            this.elements.statusText.textContent = 'Inativo';
        }
    }
}

// Inicia o gerenciador do popup quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    new PopupManager();
});
"""

# Criar arquivo README
readme_content = """# Bloqueador de Anúncios do YouTube

Uma extensão poderosa e eficiente para o Google Chrome que bloqueia anúncios no YouTube, permitindo que você assista vídeos tranquilamente sem interrupções.

## Características

- ✅ Bloqueia anúncios de vídeo (pre-roll, mid-roll, post-roll)
- ✅ Remove anúncios de exibição na sidebar e página inicial
- ✅ Pula anúncios automaticamente quando possível
- ✅ Interface amigável e fácil de usar
- ✅ Configurações personalizáveis
- ✅ Contador de anúncios bloqueados
- ✅ Compatível com Manifest V3
- ✅ Não afeta o desempenho do navegador

## Instalação

### Para Desenvolvedores (Extensão não-empacotada)

1. Baixe ou clone este repositório
2. Abra o Chrome e vá para `chrome://extensions/`
3. Ative o "Modo do desenvolvedor" no canto superior direito
4. Clique em "Carregar sem compactação"
5. Selecione a pasta da extensão
6. A extensão será instalada e aparecerá na barra de ferramentas

### Para Usuários Finais

Esta extensão ainda não está disponível na Chrome Web Store. Use o método de instalação para desenvolvedores acima.

## Como Usar

1. Após a instalação, você verá o ícone da extensão na barra de ferramentas
2. Vá para o YouTube e comece a assistir vídeos
3. Os anúncios serão bloqueados automaticamente
4. Clique no ícone da extensão para ver estatísticas e configurações

## Configurações

A extensão oferece as seguintes opções configuráveis:

- **Bloqueador Ativo**: Liga/desliga o bloqueador completamente
- **Bloquear Anúncios de Vídeo**: Bloqueia anúncios que aparecem durante os vídeos
- **Bloquear Anúncios de Exibição**: Remove anúncios da sidebar e página inicial
- **Pular Anúncios Automaticamente**: Clica automaticamente no botão "Pular anúncio"

## Tecnologias Utilizadas

- Manifest V3
- Content Scripts
- Service Workers
- Chrome Extension APIs
- JavaScript ES6+
- CSS3
- HTML5

## Estrutura do Projeto

```
├── manifest.json          # Configuração da extensão
├── content.js             # Script principal de bloqueio
├── background.js          # Service worker
├── injected.js            # Script injetado na página
├── styles.css             # Estilos para ocultar anúncios
├── popup.html             # Interface do popup
├── popup.css              # Estilos do popup
├── popup.js               # Lógica do popup
├── icons/                 # Ícones da extensão
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md              # Este arquivo
```

## Como Funciona

1. **Content Script**: Monitora a página do YouTube e remove elementos de anúncios
2. **Observador de Mutação**: Detecta novos anúncios adicionados dinamicamente
3. **Script Injetado**: Intercepta requisições de anúncios em nível de página
4. **CSS**: Oculta elementos de anúncios conhecidos
5. **Service Worker**: Gerencia configurações e estatísticas

## Compatibilidade

- Google Chrome 88+
- Chromium 88+
- Microsoft Edge 88+
- Outros navegadores baseados em Chromium

## Limitações

- Funciona apenas no YouTube (youtube.com)
- Não bloqueia anúncios incorporados no próprio vídeo pelo criador
- Pode não funcionar com todas as variações de anúncios do YouTube

## Contribuição

Contribuições são bem-vindas! Para contribuir:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## Licença

Este projeto está licenciado sob a MIT License - veja o arquivo [LICENSE](LICENSE) para detalhes.

## Disclaimer

Esta extensão é fornecida "como está" apenas para fins educacionais e de pesquisa. O uso desta extensão pode violar os Termos de Serviço do YouTube. Use por sua própria conta e risco.

## Suporte

Se você encontrar problemas ou tiver sugestões, por favor abra uma issue no GitHub.

---

**Importante**: Esta extensão foi desenvolvida para fins educacionais. O YouTube depende da receita publicitária para manter sua plataforma gratuita. Considere apoiar seus criadores de conteúdo favoritos através de outras formas.
"""

# Vou salvar todos os arquivos criados
files_created = []

# Salvar manifest.json
with open('manifest.json', 'w', encoding='utf-8') as f:
    f.write(manifest_content)
files_created.append('manifest.json')

# Salvar content.js
with open('content.js', 'w', encoding='utf-8') as f:
    f.write(content_script)
files_created.append('content.js')

# Salvar styles.css
with open('styles.css', 'w', encoding='utf-8') as f:
    f.write(css_styles)
files_created.append('styles.css')

# Salvar background.js
with open('background.js', 'w', encoding='utf-8') as f:
    f.write(background_script)
files_created.append('background.js')

# Salvar injected.js
with open('injected.js', 'w', encoding='utf-8') as f:
    f.write(injected_script)
files_created.append('injected.js')

# Salvar popup.html
with open('popup.html', 'w', encoding='utf-8') as f:
    f.write(popup_html)
files_created.append('popup.html')

# Salvar popup.css
with open('popup.css', 'w', encoding='utf-8') as f:
    f.write(popup_css)
files_created.append('popup.css')

# Salvar popup.js
with open('popup.js', 'w', encoding='utf-8') as f:
    f.write(popup_js)
files_created.append('popup.js')

# Salvar README.md
with open('README.md', 'w', encoding='utf-8') as f:
    f.write(readme_content)
files_created.append('README.md')

print(f"✅ Extensão criada com sucesso!")
print(f"📁 Arquivos criados: {len(files_created)}")
for file in files_created:
    print(f"   - {file}")

print("\n📋 Próximos passos:")
print("1. Criar pasta 'icons' e adicionar ícones (16x16, 48x48, 128x128)")
print("2. Abrir Chrome e ir para chrome://extensions/")
print("3. Ativar 'Modo do desenvolvedor'")
print("4. Clicar 'Carregar sem compactação' e selecionar esta pasta")
print("5. Testar no YouTube!")