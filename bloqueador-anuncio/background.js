// Bloqueador de Anúncios do YouTube - Background Script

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
