# Bloqueador de Anúncios do YouTube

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
