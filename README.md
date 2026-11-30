# Site da Ferban Usinagem e Ferramentaria

Site institucional de uma página (Indaiatuba/SP). Estático: HTML, CSS e JavaScript, sem framework.
Mesma base dos sites da PAM, Pastri e Terto.

```bash
npm run dev       # http://localhost:4185 (arquivos como estão)
npm run preview   # gera a dist/ e abre em http://localhost:4186
npm i --no-save sharp && npm run imagens   # refaz assets/img/ a partir de fotos-origem/
```

## Publicar na Vercel

- **Framework Preset**: `Other` | **Build Command**: `npm run build` | **Output Directory**: `dist`
- **SITE_URL** = o domínio definitivo. Sem ele, o build usa o endereço do projeto na Vercel.

## A hero

Segue `fotos-origem/prototipo-hero.webp`. A foto é um recorte do próprio esboço (668x354 px), e o
painel azul da direita (`.hero__painel` no CSS) fica exatamente por cima do painel desenhado nela.
Por isso o recorte em `scripts/gerar-imagens.cjs` e o `.hero__painel` precisam mudar juntos. Com a
foto original em alta resolução, sem texto, a hero fica mais nítida em telas grandes.

## Onde mudar

- WhatsApp: `assets/js/main.js` (`var WHATSAPP`), os links `wa.me` e o `application/ld+json` do `index.html`.
- FAQ: no `<details>` visível **e** no `FAQPage` do `application/ld+json` (o build avisa se diferirem).
- As seções do CSS são numeradas e o `build.js` depende disso (`SECOES_CRITICAS`).

## O que falta o cliente mandar ou confirmar

- Logo corrigido: no selo está escrito "USINAGEM CONVENCIAL" (o certo é CONVENCIONAL). O emblema de
  engrenagem usado no esboço também não veio em arquivo.
- Fotos da oficina e lista de máquinas para a seção Estrutura.
- Origem das fotos `disco-par`, `disco-montado` e `disco-ranhura`: vieram como captura de tela de anúncio.
- Se o preço do serviço de discos (R$ 350 o par, no catálogo) deve aparecer. Hoje não aparece.
- E-mail, horário de atendimento, domínio e região atendida.
