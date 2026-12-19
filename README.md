# NWBSOFT — Site Institucional

Landing page institucional da NWBSOFT (execução local — versão Alpha).

## Escopo implementado (Alpha)

- **Header:** barra fixa clara com wordmark `NWBSOFT`, âncoras distintas (`Soluções` → `#solucoes`, `Serviços` → `#servicos`, `Sobre` → `#sobre`, `Contato` → `#contato`) e menu mobile acessível (`Suporte` e `Área do Cliente` ocultos temporariamente até disponibilidade dos canais).
- **Hero:** composição em duas colunas com fundo grafite/teal estático e cartão translúcido (`NWBSOFT` / `OTIMIZE`) com `backdrop-filter` e fallback sólido.
- **WhatWeDo (`#solucoes`):** seção aberta com as duas frentes (`DESENVOLVIMENTO DE SOFTWARE` e `SERVIÇOS DE TI`).
- **Portfolio (`#familia-izi`):** família **izi** com os 6 produtos (`iziRP`, `iziHelp`, `iziContract`, `iziBook`, `iziSales`, `iziStore`), borda uniforme (`NWB-UI-001`) e aviso de disponibilidade futura.
- **Services (`#servicos`):** divisão **NWBTech** com as 6 áreas planejadas em estruturação (`Suporte técnico`, `Manutenção preventiva`, `Infraestrutura de TI`, `Segurança e backups`, `Apoio tecnológico empresarial`, `Gestão de sistemas empresariais`) e aviso de modelo recorrente em estruturação.
- **About (`#sobre`):** seção **Sobre a NWBSOFT** com posicionamento institucional e os 3 pilares (`Vivência em ambientes críticos`, `Atuação ponta a ponta`, `Gestão e previsibilidade`).
- **ContactCTA (`#contato`):** faixa clara de chamada (`Vamos conversar?`) direcionada ao canal WhatsApp `(43) 99951-4283`.
- **Footer:** rodapé minimalista com âncoras internas reais e ano dinâmico.

## Estrutura de código

```text
src/
├── components/   # Header, Hero, WhatWeDo, Portfolio, Services, About, ContactCTA, Footer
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

## Deploy na Cloudflare (Workers Static Assets)

- **Configuração:** `wrangler.jsonc` (`name: "nwbsoft-site"`, `assets.directory: "./dist"`, `observability` e traces habilitados)
- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
- **Node.js version:** fixada em `.node-version` (`24`)
- **Headers e cache:** configurados em `public/_headers` (copiados automaticamente para `dist/_headers`)
- **SEO básico:** `public/robots.txt`, `public/sitemap.xml` e metadados canônicos/Open Graph para `https://nwbsoft.com.br/` em `index.html`
