# Entre Águas Experience

> Mais do que uma hospedagem. Uma experiência.

Progressive Web App (PWA) estática que serve como guia digital de hospedagem para a Chácara Entre Águas — apresenta informações da propriedade, comodidades e um "concierge" digital para os hóspedes.

## Stack

- HTML, CSS e JavaScript puro (ES modules) — sem build step, sem dependências de terceiros.
- PWA com `manifest.json` e `service-worker.js`.

## Estrutura do projeto

```
index.html            # ponto de entrada
manifest.json         # manifesto da PWA
service-worker.js     # service worker (offline/cache)
assets/
  css/                # estilos (tokens, base, componentes, páginas)
  js/                 # app.js, router.js, state.js, config.js
  images/             # ícones e imagens de UI
components/           # componentes de UI reutilizáveis
screens/               # telas do app (Splash, Concierge)
properties/            # dados e imagens específicos de cada propriedade
```

## Como rodar localmente

Por ser um site estático, basta servir a pasta raiz com qualquer servidor HTTP simples. Exemplo com Python:

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000` no navegador.
