# Portfólio Pessoal

Site de portfólio simples, responsivo e com servidor local em **Node.js** (sem dependências externas).

## Estrutura do projeto

```text
.
├── assets/
│   ├── styles.css   # Estilos e temas claro/escuro
│   └── script.js    # Interatividade (tema, menu mobile, copiar e-mail)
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

Para reiniciar automaticamente ao editar `server.js`:

```bash
npm run dev
```

Depois, abra no navegador: `http://localhost:3000`.

> Você também pode definir outra porta via variável de ambiente, por exemplo: `PORT=8080 node server.js`.

## Como personalizar

1. Edite `index.html` com seu nome, descrição, projetos, habilidades e links de contato.
2. Ajuste cores e fontes em `assets/styles.css` (variáveis CSS em `:root` e `[data-theme="dark"]`).
