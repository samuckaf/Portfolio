# Portfólio · Samucka

Portfólio pessoal de **UI Designer** em evolução para **UX/UI Design**, construído com **Material Design 3**, tipografia **Google Sans Flex** e servidor local em **Node.js** sem dependências externas.

## Estrutura do projeto

```text
.
├── assets/
│   ├── css/
│   │   ├── colors.css      # Paleta M3 claro/escuro (HCT), state layers e elevação
│   │   ├── tokens.css      # Fundações de espaçamento, forma e movimento
│   │   ├── typography.css  # Tokens e classes M3 (15 Baseline + 15 Emphasized)
│   │   ├── base.css        # Reset, scrollbars, ícones e acessibilidade
│   │   ├── layout.css      # Header, navegação, títulos de seção e rodapé
│   │   ├── components.css  # Botões, cards, chips, split button, FAB, snackbar e tooltip
│   │   └── portfolio.css   # Seções específicas da página inicial do portfólio
│   ├── styles.css          # Ponto de entrada agregador (compatibilidade via @import)
│   └── script.js           # Tema, filtros, split button, snackbar e tooltips
├── tema/
│   ├── index.html   # Página privada de edição de cores (Material Theme Builder)
│   ├── tema.css     # Estilos do editor de tema
│   └── tema.js      # Gerador HCT via @material/material-color-utilities
├── tipografia/
│   ├── index.html      # Estudo interativo de tipografia Material Design 3
│   ├── tipografia.css  # Estilos do laboratório e escala tipográfica
│   └── tipografia.js   # Simulador de eixos variáveis e tabela de 30 tokens
├── index.html       # Página inicial do portfólio
├── server.js        # Servidor HTTP local em Node.js + API local para salvar tema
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

- **Portfólio:** `http://localhost:3000`
- **Editor de tema Material Design 3:** `http://localhost:3000/tema`
- **Estudo de Tipografia Material Design 3:** `http://localhost:3000/tipografia`

> No editor (`/tema`), você escolhe a cor semente, o esquema (`Tonal Spot`, `Expressive`, `Vibrant`, etc.) e o contraste usando o algoritmo oficial **HCT**. Ao clicar em **Salvar no Portfólio**, o servidor local atualiza os tokens diretamente em `assets/css/colors.css`.

## Como personalizar

1. Atualize os links reais do **Figma**, **LinkedIn**, **Instagram** e e-mail em `index.html`.
2. Substitua os cards modelo em `#projetos` pelos seus estudos de caso e imagens/mockups.
3. Acesse `/tema` com o servidor local rodando para testar e salvar novas cores no `assets/css/colors.css`.
