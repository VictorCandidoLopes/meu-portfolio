// Bloqueador de Anúncios do YouTube - Content Script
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
