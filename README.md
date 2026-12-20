# NWBSOFT — Site Institucional

Site institucional da NWBSOFT em https://nwbsoft.com.br/.

## Escopo implementado (Alpha)

- **Header:** barra fixa clara com wordmark `NWBSOFT`, âncoras distintas (`Soluções` → `#solucoes`, `Serviços` → `#servicos`, `Sobre` → `#sobre`, `Contato` → `#contato`) e menu mobile acessível (`Suporte` e `Área do Cliente` ocultos temporariamente até disponibilidade dos canais).
- **Hero:** composição em duas colunas com fundo grafite/teal estático e cartão translúcido (`NWBSOFT` / `OTIMIZE`) com `backdrop-filter` e fallback sólido.
- **WhatWeDo (`#solucoes`):** seção aberta com as duas frentes (`DESENVOLVIMENTO DE SOFTWARE` e `SERVIÇOS DE TI`).
- **Portfolio (`#familia-izi`):** família **izi** com os 6 produtos (`iziRP`, `iziHelp`, `iziContract`, `iziBook`, `iziSales`, `iziStore`), borda uniforme (`NWB-UI-001`) e aviso de disponibilidade futura.
- **Services (`#servicos`):** divisão **NWBTech** com as 6 áreas de atuação (`Suporte técnico`, `Manutenção preventiva`, `Infraestrutura de TI`, `Segurança e backups`, `Apoio tecnológico empresarial`, `Gestão de sistemas empresariais`) e botão [Conheça a NWBTech](https://tech.nwbsoft.com.br/).
- **About (`#sobre`):** seção **Sobre a NWBSOFT** com posicionamento institucional e os 3 pilares (`Vivência em ambientes críticos`, `Atuação ponta a ponta`, `Gestão e previsibilidade`).
- **ContactCTA (`#contato`):** faixa clara de chamada (`Vamos conversar?`) direcionada ao canal WhatsApp `(43) 99951-4283`.
- **Footer:** rodapé com navegação interna, ano dinâmico e link para [Privacidade e cookies](/privacidade/index.html).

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

- Trabalhar em branch isolada a partir da main atualizada. Exigir autorização explícita do gestor antes de push, merge e publicação.
- Documentação corporativa de referência: `C:\Dev\nwbsoft\engineering`.

## Comandos locais

```powershell
npm ci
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
- O build do Vite gera a página inicial, `privacidade/index.html` e `404.html`. O passo de pré-renderização usa o React já instalado para incluir o conteúdo da inicial no HTML. O navegador ativa as interações com hidratação. Não há servidor Node em produção.
- O Worker usa `404-page` para caminhos desconhecidos. Confira o status HTTP com Wrangler local ou em produção. O preview do Vite não reproduz os cabeçalhos da Cloudflare.

## SEO e privacidade

- O sitemap lista somente a inicial e a página de privacidade. Atualize `lastmod` após mudanças relevantes. Confira as canônicas HTTPS, o JSON-LD da organização, os links de compartilhamento e as imagens locais.
- Mantenha o arquivo de verificação HTML do Google em `public/` enquanto a propriedade depender dele. Não o inclua no sitemap.
- O rodapé leva a `/privacidade/`. O site não instala cookies de marketing nem grava dados de navegação no armazenamento local. Há medição de desempenho injetada pela Cloudflare em produção e possibilidade de cookies técnicos de segurança.
- Antes de introduzir rastreamento ou novas finalidades, revisar a política, a base legal e a necessidade de controles de consentimento. Não carregar tecnologias que dependam de consentimento antes da escolha do visitante.
