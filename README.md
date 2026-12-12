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

Segue `fotos-origem/prototipo-hero.webp`. A foto é de banco de imagens (Unsplash, ver
`fotos-origem/CREDITOS.txt`), com o tom azul aplicado pelo `gerar-imagens.cjs` (`azul`). O painel
azul da direita é desenhado no CSS (`.hero__painel`).

## Estrutura da página

Versão enxuta, seguindo o site de referência que o cliente mandou: Hero, faixa, Serviços, Sobre, Projetos,
FAQ (5 perguntas) e Contato. Títulos de seção centralizados com tracinho azul (`.sec-head--c`).

- **Serviços**: três painéis escuros numerados ("01 · Usinagem"...) sobre a foto do serviço desfocada
  (`.painel`), mais os cards de Soldas e Discos de freio.
- **Projetos**: visor com uma foto grande, setas, deslize no celular e miniaturas (`#galeria`, bloco 5b do
  `main.js`). Sem JavaScript, as 8 fotos aparecem uma embaixo da outra.
- Saíram Estrutura, Como trabalhamos, Diferenciais e a faixa azul de CTA (repetiam os Serviços e a faixa).
  As fotos delas continuam em `assets/img/` caso voltem.

## Onde mudar

- WhatsApp: `assets/js/main.js` (`var WHATSAPP`), os links `wa.me` e o `application/ld+json` do `index.html`.
- FAQ: no `<details>` visível **e** no `FAQPage` do `application/ld+json` (o build avisa se diferirem).
- As seções do CSS são numeradas e o `build.js` depende disso (`SECOES_CRITICAS`).

## O que falta o cliente mandar ou confirmar

- Logo corrigido: no selo está escrito "USINAGEM CONVENCIAL" (o certo é CONVENCIONAL). O emblema de
  engrenagem usado no esboço também não veio em arquivo.
- Fotos `disco-par`, `disco-montado` e `disco-ranhura` (captura de tela de anúncio): saíram da galeria na versão enxuta.
- Se o preço do serviço de discos (R$ 350 o par, no catálogo) deve aparecer. Hoje não aparece.
- E-mail, horário de atendimento, domínio e região atendida.
