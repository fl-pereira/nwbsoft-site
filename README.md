# NWBSOFT — Site Institucional

Landing page institucional da NWBSOFT (execução local — versão Alpha).

## Escopo implementado (Alpha)

- **Header:** barra fixa clara com wordmark `NWBSOFT`, âncoras reais (`Soluções`, `Serviços`, `Sobre`, `Contato`), menu mobile acessível e ações provisórias (`Suporte`, `Área do Cliente`) sem URLs fictícias.
- **Hero:** composição em duas colunas com fundo grafite/teal estático e cartão translúcido com `backdrop-filter` e fallback sólido.
- **WhatWeDo:** seção aberta com duas frentes (`Desenvolvimento de software` e `Serviços de TI` em estruturação).
- **Portfolio:** 5 cards do ecossistema (`PTRP`, `ContratoHub`, `CentralDesk`, `Base de Conhecimento`, `Propostas`) com borda uniforme (`NWB-UI-001`) e aviso discreto de disponibilidade futura.
- **ContactCTA:** faixa clara de chamada (`Vamos conversar?`) com botão provisório acessível.
- **Footer:** rodapé minimalista com âncoras internas reais e ano dinâmico.

## Estrutura de código

```text
src/
├── components/   # Header, Hero, WhatWeDo, Portfolio, ContactCTA, Footer
├── content/      # siteContent.ts (textos e links centralizados)
├── hooks/        # useRevealOnScroll.ts (IntersectionObserver + prefers-reduced-motion)
├── styles/       # tokens.css, reset.css, global.css
└── __tests__/    # App.test.tsx (Vitest + Testing Library)
```

## Governança

- Repositório local isolado na branch `feat/alpha-institutional-site`; não publicar, realizar push, merge ou deploy sem autorização explícita do gestor.
- Documentação corporativa de referência: `C:\Dev\nwbsoft\engineering`.

## Comandos locais

```powershell
npm install
npm run dev
npm run typecheck
npm run lint
npm run test
npm run build
npm run preview
```
