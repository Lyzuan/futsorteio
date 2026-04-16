# Deploy Web

Esta aplicacao pode ser publicada como site estatico usando apenas o frontend.

## Como funciona

- O frontend roda no navegador.
- Os dados ficam salvos no `localStorage`.
- Nao depende do backend para testes web.
- Cada navegador/dispositivo tera seus proprios dados.

## Build local

Na raiz do projeto:

```bash
npm install
npm run build
```

O build final sera gerado em:

```text
dist/
```

## Deploy no Vercel

1. Suba o projeto para um repositorio GitHub.
2. Entre no Vercel.
3. Importe o repositorio.
4. O Vercel deve detectar Vite automaticamente.
5. Publice com:

```text
Build Command: npm run build
Output Directory: dist
```

O arquivo `vercel.json` ja foi adicionado para isso.

## Deploy no Netlify

1. Suba o projeto para GitHub.
2. Importe no Netlify.
3. Configure:

```text
Build command: npm run build
Publish directory: dist
```

## Importante

- O backend em `src/backend` nao precisa ser publicado para esta versao.
- Como usa `localStorage`, se o usuario limpar os dados do navegador, perde o historico salvo.
- Os dados nao sincronizam entre celular, notebook e outros navegadores.
