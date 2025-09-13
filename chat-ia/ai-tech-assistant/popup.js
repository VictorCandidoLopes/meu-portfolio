// JavaScript do Popup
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
