// Script injetado no contexto da página YouTube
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
