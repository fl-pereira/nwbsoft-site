# NWBSOFT — Site Institucional

Site institucional da NWBSOFT em https://nwbsoft.com.br/.

## Alpha · site institucional e família izi

- **Header:** barra fixa clara com wordmark `NWBSOFT`, âncoras distintas (`Soluções` → `#solucoes`, `Serviços` → `#servicos`, `Sobre` → `#sobre`, `Contato` → `#contato`) e menu mobile acessível (`Suporte` e `Área do Cliente` ocultos temporariamente até disponibilidade dos canais).
- **Hero:** composição em duas colunas com fundo grafite/teal estático e cartão translúcido (`NWBSOFT` / `OTIMIZE`) com `backdrop-filter` e fallback sólido.
- **WhatWeDo (`#solucoes`):** seção aberta com as duas frentes (`DESENVOLVIMENTO DE SOFTWARE` e `SERVIÇOS DE TI`).
- **Portfolio (`#familia-izi`):** família **izi** com os 6 produtos (`iziRP`, `iziHelp`, `iziContract`, `iziBook`, `iziSales`, `iziStore`), links para páginas individuais e aviso de disponibilidade futura.
- **Services (`#servicos`):** divisão **NWBTech** com as 6 áreas expansíveis de atuação (`Suporte técnico`, `Manutenção preventiva`, `Infraestrutura de TI`, `Segurança e backups`, `Apoio tecnológico empresarial`, `Gestão de sistemas empresariais`) e botão [Conheça a NWBTech](https://tech.nwbsoft.com.br/).
- **About (`#sobre`):** seção **Sobre a NWBSOFT** com posicionamento institucional e investigação de falhas, implantação e histórico de atendimento.
- **ContactCTA (`#contato`):** faixa clara de chamada (`Vamos conversar?`) direcionada ao canal WhatsApp `(43) 99951-4283`.
- **Footer:** rodapé com navegação interna, ano dinâmico e link para [Privacidade e cookies](/privacidade/index.html).

## Estrutura de código

```text
src/
├── components/   # Header, Hero, WhatWeDo, Portfolio, Services, About, ProductPage, ContactCTA, Footer
├── content/      # siteContent.ts e productPages.ts (textos, exemplos e links)
├── styles/       # tokens.css, reset.css, global.css
└── __tests__/    # App.test.tsx (Vitest + Testing Library)
```

## Páginas da família izi

Cada endereço `/produtos/<id>/` recebe HTML próprio no build. O desenvolvimento resolve os mesmos caminhos pelo Vite. As seis páginas públicas de apresentação usam `noindex,follow` e ficam fora do sitemap. A inclusão no índice depende de decisão do gestor. Os exemplos são fictícios e não anunciam disponibilidade comercial.

Em `src/content/productPages.ts`, a propriedade opcional `screenshot` substitui o exemplo ilustrativo no produto correspondente. Use o endereço local em `src`, descrição em `alt`, dimensões originais em `width` e `height` e uma legenda em `caption`. Exemplo de preenchimento futuro, somente após a captura existir e ser aprovada.

```ts
screenshot: {
  src: '/produtos/izisales/proposta.webp',
  alt: 'Proposta com itens de cobrança única e mensal em colunas separadas',
  width: 1440,
  height: 960,
  caption: 'Revisão da proposta com dados de demonstração.',
},
```

Usar imagem local otimizada, com dados fictícios e sem credenciais. Conferir legibilidade em celular e desktop. A legenda acima é apenas um exemplo. Ajustá-la à tela e às dimensões reais.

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
- O bloco vazio `previews` habilita a prévia de branch pelo comando `wrangler preview` sem configurações adicionais. Conferir a URL informada pelo bot da Cloudflare no PR antes do merge.
- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
- **Node.js version:** fixada em `.node-version` (`24`)
- **Headers e cache:** configurados em `public/_headers` (copiados automaticamente para `dist/_headers`)
- O build do Vite gera a página inicial, `privacidade/index.html` e `404.html`. O passo de pré-renderização usa o React já instalado para incluir o conteúdo da inicial e de cada produto no HTML. O navegador ativa as interações com hidratação. Não há servidor Node em produção.
- O Worker usa `404-page` para caminhos desconhecidos. Confira o status HTTP com Wrangler local ou em produção. O preview do Vite não reproduz os cabeçalhos da Cloudflare.

## SEO e privacidade

- O sitemap lista somente a inicial e a página de privacidade. Atualize `lastmod` após mudanças relevantes. Confira as canônicas HTTPS, o JSON-LD da organização, os links de compartilhamento e as imagens locais.
- Mantenha o arquivo de verificação HTML do Google em `public/` enquanto a propriedade depender dele. Não o inclua no sitemap.
- O rodapé leva a `/privacidade/`. O site não instala cookies de marketing nem grava dados de navegação no armazenamento local. Há medição de desempenho injetada pela Cloudflare em produção e possibilidade de cookies técnicos de segurança.
- Antes de introduzir rastreamento ou novas finalidades, revisar a política, a base legal e a necessidade de controles de consentimento. Não carregar tecnologias que dependam de consentimento antes da escolha do visitante.
