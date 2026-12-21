# NWBSOFT · Guia de texto e layout

O visitante deve entender o que cada software faz, distinguir os serviços da NWBTech e encontrar o contato pelo WhatsApp.

## Fluxo para o designer e para assistentes de IA

1. Leia o [README](README.md), confira os PRs abertos e rode `git status`. Se houver mudanças locais, preserve-as. Com a pasta limpa, rode `git fetch origin` e crie uma branch a partir da versão atual, por exemplo `git switch -c design/revisao-copy-layout origin/main`. Se a tarefa já tiver branch, retome-a.
2. Trabalhe no texto e no layout combinados. Use português do Brasil, exemplos concretos e botões que expliquem a ação. Reaproveite os estilos existentes. Não inclua dependências, rastreadores, credenciais, dados reais de clientes ou imagens sem autorização.
3. Revise o diff e rode `git diff --check`. Faça commit apenas dos arquivos da tarefa. Com autorização para enviar a branch, use `git push -u origin HEAD` após confirmar que está na branch de trabalho. Considere toda prévia pública.
4. No GitHub, abra um Pull Request (PR) para `main`. Inclua objetivo, páginas afetadas, capturas de antes e depois no celular e desktop, link da prévia quando disponível, verificações e limitações. Solicite revisão técnica e aprovação visual do gestor. Se mudar o conteúdo, peça nova revisão.
5. Pare no PR. Nunca envie diretamente à `main`, force o envio, faça merge ou publique por iniciativa própria. A integração pode disparar publicação automática. Não altere permissões, automações, DNS ou Cloudflare para entregar ajustes visuais.

## Onde editar

| Objetivo | Arquivo ou pasta |
| --- | --- |
| Textos da inicial, botões e portfólio | `src/content/siteContent.ts` |
| Introdução, etapas e exemplo de cada produto | `src/content/productPages.ts` |
| Estrutura em React e TypeScript | `src/components/` |
| Cores, tipografia, espaçamento e responsividade | `src/styles/` |

Para encurtar o texto de abertura, comece em `heroContent`. Preserve os identificadores das âncoras e os destinos dos botões. Não edite `dist/`, que é gerado pelo build.

## Decisões que precisam ser preservadas

- Mantenha o N geométrico, Inter local, grafite e verdes, “DESCOMPLIQUE SUA ROTINA” e “OTIMIZE”. Apresente mudanças dessas referências como propostas para aprovação.
- Mantenha iziRP, iziHelp, iziContract, iziBook, iziSales e iziStore. Use exemplos fictícios. O iziBook está em planejamento. Não anuncie lançamento, preços, garantias de conformidade ou recursos sem validação. Suporte e área do cliente seguem ocultos.
- Para trocar um exemplo por uma captura aprovada, use `screenshot` conforme o README, com dados de demonstração, texto alternativo, dimensões e legenda. Confira a leitura em celular.
- Preserve privacidade, canônicas, verificação do Google e o sitemap com inicial e privacidade. Os seis produtos usam `noindex,follow`. Não mude essa política em um PR de design.
- Preserve `scripts/prerender.mjs`, o CSS versionado em `/styles/`, a compatibilidade com `/assets/`, a revalidação em `public/_headers` e a configuração de prévias do Worker.

## Como visualizar e conferir

Use Node.js 24. Na raiz, rode `npm ci` e `npm run dev`. Abra o endereço local indicado pelo Vite. Antes de entregar, execute `npm run typecheck`, `npm run lint`, `npm run test` e `npm run build`. Confira o resultado com `npm run preview`.

- Teste em 360 e 1440 px. Verifique a fonte Inter aplicada, cabeçalho fixo, logo, contraste, foco visível, menu por teclado e Escape, sem rolagem lateral. Uma resposta HTTP 200 do CSS não garante a aplicação do estilo.
- Abra um produto pelo portfólio e volte. Se alterar componentes comuns, percorra os seis produtos. Confira NWBTech, privacidade e o destino do WhatsApp sem enviar mensagem.
- Na prévia da Cloudflare, confira os estilos em aba nova e ao recarregar uma aba anterior. O Vite local não reproduz as regras de cache e 404 da hospedagem.
