# Portfólio · Samucka

Portfólio pessoal de **UI Designer** em evolução para **UX/UI Design**, construído com **Material Design 3 Expressive** (paleta roxo aesthetic), tipografia **Google Sans Flex** e servidor local em **Node.js** sem dependências externas.

## Estrutura do projeto

```text
.
├── assets/
│   ├── styles.css   # Tokens Material Design 3, temas claro/escuro e layout
│   └── script.js    # Tema, filtros de projetos, menu mobile e copiar e-mail
├── index.html       # Página inicial do portfólio
├── server.js        # Servidor HTTP local em Node.js
├── package.json
└── .gitignore
```

## Como executar localmente

Pré-requisito: [Node.js](https://nodejs.org/) (v18 ou superior).

```bash
node server.js
```

Ou usando npm:

```bash
npm start
```

Depois, abra no navegador: `http://localhost:3000`.

## Como personalizar

1. Atualize os links reais do **Figma**, **LinkedIn**, **Instagram** e e-mail em `index.html`.
2. Substitua os cards modelo em `#projetos` pelos seus estudos de caso e imagens/mockups.
3. Ajuste os tokens `--md-sys-color-*` em `assets/styles.css` se quiser refinar os tons de roxo.
