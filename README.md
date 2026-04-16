# Futsorteio

Aplicacao web para organizacao de peladas e futsal, com cadastro de jogadores, sorteio balanceado de times, controle de sessao ao vivo, historico de partidas e ranking individual.

## Visao Geral

O projeto foi estruturado para funcionar de forma simples no navegador, utilizando `localStorage` para persistencia local dos dados. Isso permite publicar a aplicacao como frontend estatico, sem dependencia obrigatoria de backend para uso basico e testes.

Principais funcionalidades:

- cadastro, edicao e remocao de jogadores
- definicao de presenca para o sorteio
- sorteio balanceado por nivel dos jogadores
- sessao ao vivo com rotacao de times
- registro de gols com assistencia obrigatoria
- encerramento automatico da partida com 2 gols
- encerramento de sessao com definicao de campeao
- historico de partidas e sessoes
- ranking de jogadores por desempenho

## Tecnologias

- React
- Vite
- JavaScript
- localStorage

## Estrutura do Projeto

```text
futsorteio/
├─ src/
│  ├─ backend/
│  │  ├─ constants.js
│  │  ├─ playerService.js
│  │  ├─ sessionService.js
│  │  ├─ statisticsService.js
│  │  ├─ storageService.js
│  │  ├─ teamService.js
│  │  └─ server.js
│  ├─ frontend/
│  │  ├─ components/
│  │  ├─ context/
│  │  ├─ hooks/
│  │  ├─ pages/
│  │  ├─ store/
│  │  └─ styles/
│  └─ main.jsx
├─ index.html
├─ package.json
├─ vite.config.js
└─ vercel.json
```

## Como Executar Localmente

Na raiz do projeto:

```bash
npm install
npm run dev
```

Depois, acesse:

```text
http://localhost:5173
```

## Build para Producao

```bash
npm run build
```

Os arquivos finais serao gerados em:

```text
dist/
```

## Deploy

O projeto esta preparado para deploy estatico em plataformas como:

- Vercel
- Netlify

Configuracao esperada:

- Build command: `npm run build`
- Output directory: `dist`

Como a aplicacao utiliza `localStorage`, o backend nao e necessario para a versao web de testes.

## Persistencia de Dados

Atualmente, os dados sao armazenados localmente no navegador do usuario.

Isso significa:

- os dados permanecem entre acessos no mesmo navegador
- os dados nao sao sincronizados entre dispositivos
- se o usuario limpar os dados do navegador, o historico sera perdido

## Regras Atuais da Sessao

- o sorteio distribui os jogadores em times com quantidade igual
- o balanceamento busca aproximar o nivel total das equipes
- cada gol exige assistencia para ser registrado
- assistencia nao altera o placar
- a partida termina automaticamente quando um time faz 2 gols
- ao fim da sessao, e possivel definir um time campeao

## Evolucoes Futuras

Possiveis proximos passos para o projeto:

- autenticacao de usuarios
- persistencia remota em banco de dados
- sincronizacao entre dispositivos
- transformacao em aplicativo Android com Capacitor
- dashboard administrativo e relatorios

## Status do Projeto

Projeto funcional para uso local e testes em ambiente web, com deploy simplificado e arquitetura preparada para evolucao futura.
