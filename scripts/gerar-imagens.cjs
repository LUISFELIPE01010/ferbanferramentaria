#!/usr/bin/env node
/* gerar-imagens.cjs — cria assets/img/ a partir de fotos-origem/.
     npm i --no-save sharp
     npm run imagens
   Para trocar uma foto: salve a nova em fotos-origem/ com o mesmo nome e rode.
   De onde veio cada imagem: fotos-origem/CREDITOS.txt */
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const RAIZ = path.resolve(__dirname, '..');
const ORIGEM = path.join(RAIZ, 'fotos-origem');
const DESTINO = path.join(RAIZ, 'assets/img');
const MARINHO = '#002952';
const QUALIDADE = { webp: 80, avif: 54 };
const G = [320, 480, 640];

/* foco: 0 corta pelo topo, 1 pela base | recorte: [esq, topo, larg, alt] em px
   azul: 0 a 1, quanto do tom azul da marca entra na foto */
const FOTOS = {
  // banco de imagens (Unsplash), no tom azul do esboco. O recorte deixa a fresa
  // no meio da area livre, fora do painel azul da direita
  'hero':         { de: 'hero-fresa.jpg', recorte: [280, 400, 2880, 1526], proporcao: 668 / 354, larguras: [668, 1000, 1400, 1900, 2400], azul: 0.78 },
  'hero-celular': { de: 'hero-fresa.jpg', recorte: [640, 190, 2230, 1770], proporcao: 446 / 354, larguras: [446, 800, 1200], azul: 0.78 },

  'srv-usinagem':     { de: 'disco-maquina.webp', proporcao: 1.5, larguras: [420, 640, 900], foco: 0.62 },
  'srv-ferramentaria':{ de: 'estampo-mp.webp',    proporcao: 1.5, larguras: [420, 640, 900], foco: 0.48 },
  'srv-dispositivos': { de: 'controle-1.png',     proporcao: 1.5, larguras: [420] },
  'sobre':            { de: 'estampo-gp.webp',    proporcao: 4 / 3, larguras: [480, 800, 1200] },
  'estrutura-1':      { de: 'estampo-mp-aberto.webp', proporcao: 1.5, larguras: [480, 800, 1200], foco: 0.6 },
  'estrutura-2':      { de: 'cravar-aberta.webp', proporcao: 1.5, larguras: [480, 800] },
  'faixa-processo':   { de: 'estampo-mp-aberto.webp', proporcao: 2.2, larguras: [800, 1280], foco: 0.5 },

  'proj-estampo-pp':        { de: 'estampo-pp.webp',        proporcao: 4 / 3, larguras: G, foco: 0.5 },
  'proj-estampo-mp':        { de: 'estampo-mp.webp',        proporcao: 4 / 3, larguras: G },
  'proj-estampo-mp-aberto': { de: 'estampo-mp-aberto.webp', proporcao: 4 / 3, larguras: G },
  'proj-estampo-gp':        { de: 'estampo-gp.webp',        proporcao: 4 / 3, larguras: G },
  'proj-estampo-gp-aberto': { de: 'estampo-gp-aberto.webp', proporcao: 4 / 3, larguras: G, foco: 0.55 },
  'proj-cravar':            { de: 'cravar.webp',            proporcao: 4 / 3, larguras: G },
  'proj-cravar-aberta':     { de: 'cravar-aberta.webp',     proporcao: 4 / 3, larguras: G },
  'proj-controle-1':        { de: 'controle-1.png',         proporcao: 4 / 3, larguras: [320, 390] },
  'proj-controle-2':        { de: 'controle-2.png',         proporcao: 4 / 3, larguras: [320, 360] },
  'proj-morsa':             { de: 'morsa.png',   recorte: [30, 14, 1000, 628],  proporcao: 4 / 3, larguras: G, encaixar: '#e9e2d3' },
  'proj-disco-maquina':     { de: 'disco-maquina.webp',     proporcao: 4 / 3, larguras: G, foco: 0.62 },
  'proj-disco-bancada':     { de: 'disco-bancada.webp',     proporcao: 4 / 3, larguras: G },
  // as tres abaixo vieram como captura de tela: o recorte tira as tarjas pretas
  'proj-disco-par':         { de: 'disco-par.png',     recorte: [52, 26, 978, 500],  proporcao: 4 / 3, larguras: G, encaixar: '#fbfbfb' },
  'proj-disco-montado':     { de: 'disco-montado.webp', recorte: [0, 8, 1080, 800],  proporcao: 4 / 3, larguras: G },
  'proj-disco-ranhura':     { de: 'disco-ranhura.webp', recorte: [0, 42, 1080, 980], proporcao: 4 / 3, larguras: G, foco: 0.5 },
};

fs.mkdirSync(DESTINO, { recursive: true });
const gerados = [];
const gravar = async (img, arq) => { await img.toFile(path.join(DESTINO, arq)); gerados.push(path.join(DESTINO, arq)); };

/* mapa de tons: sombras azul-marinho, meios-tons azul-aco, luzes quase brancas */
async function azular(buf, forca) {
  const T = [[0, 2, 14, 38], [0.3, 22, 58, 104], [0.6, 110, 153, 200], [0.82, 206, 225, 243], [1, 250, 253, 255]];
  const { data, info } = await sharp(buf).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 3) {
    const l = (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
    let k = 1; while (k < T.length - 1 && l > T[k][0]) k++;
    const a = T[k - 1], b = T[k], t = (l - a[0]) / (b[0] - a[0]);
    for (let c = 0; c < 3; c++) data[i + c] = Math.round((a[c + 1] + (b[c + 1] - a[c + 1]) * t) * forca + (data[i + c] * 0.3 + l * 255 * 0.7) * (1 - forca));
  }
  return sharp(data, { raw: { width: info.width, height: info.height, channels: 3 } }).png().toBuffer();
}

async function salvar(nome, cfg) {
  let entrada = await sharp(path.join(ORIGEM, cfg.de)).removeAlpha().png().toBuffer();
  if (cfg.recorte) {
    const [left, top, width, height] = cfg.recorte;
    entrada = await sharp(entrada).extract({ left, top, width, height }).png().toBuffer();
  }
  if (typeof cfg.foco === 'number') {
    const m = await sharp(entrada).metadata();
    let w = m.width, h = Math.round(w / cfg.proporcao);
    if (h > m.height) { h = m.height; w = Math.round(h * cfg.proporcao); }
    const top = Math.max(0, Math.min(m.height - h, Math.round(m.height * cfg.foco - h / 2)));
    entrada = await sharp(entrada).extract({ left: Math.round((m.width - w) / 2), top, width: w, height: h }).png().toBuffer();
  }
  for (const w of cfg.larguras) {
    let img = sharp(entrada).resize({ width: w, height: Math.round(w / cfg.proporcao), fit: cfg.encaixar ? 'contain' : 'cover', background: cfg.encaixar, kernel: 'lanczos3' });
    let buf = await img.png().toBuffer();
    if (cfg.azul) buf = await azular(buf, cfg.azul);
    for (const [f, quality] of Object.entries(QUALIDADE)) await gravar(sharp(buf)[f]({ quality }), `${nome}-${w}.${f}`);
  }
}

/* logo: selo redondo com fundo preto nos cantos -> recorte circular transparente */
async function fazerLogo() {
  const N = 1254;
  const mascara = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${N}" height="${N}"><ellipse cx="624" cy="616" rx="623" ry="612" fill="#fff"/></svg>`);
  const png = await sharp(path.join(ORIGEM, 'logo-ferban.webp')).ensureAlpha()
    .composite([{ input: mascara, blend: 'dest-in' }]).png().toBuffer();
  const selo = await sharp(png).extract({ left: 1, top: 4, width: 1246, height: 1224 }).png().toBuffer();
  for (const w of [100, 200, 300]) await gravar(sharp(selo).resize({ width: w }).webp({ quality: 90, alphaQuality: 100 }), `logo-ferban-${w}.webp`);
  await gravar(sharp(selo).resize({ width: 600 }).png({ compressionLevel: 9 }), 'logo-ferban.png');
  await gravar(sharp(selo).resize(180, 180, { fit: 'contain', background: '#ffffff' }).flatten({ background: '#ffffff' }).png(), 'apple-touch-icon.png');
  // o selo fica ilegivel em 32px: a aba usa as iniciais nas cores do logo
  for (const l of [32, 64]) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${l}" height="${l}"><rect width="64" height="64" rx="12" fill="${MARINHO}"/><text x="32" y="46" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="40" letter-spacing="-2"><tspan fill="#fff">F</tspan><tspan fill="#3d9bff">B</tspan></text></svg>`;
    await gravar(sharp(Buffer.from(svg)).png(), `favicon-${l}.png`);
  }
  return selo;
}

async function fazerOg(selo) {
  const W = 1200, H = 630;
  const foto = await azular(await sharp(path.join(ORIGEM, 'hero-fresa.jpg')).extract({ left: 640, top: 190, width: 2230, height: 1770 })
    .resize({ width: 794, height: H, fit: 'cover' }).png().toBuffer(), 0.78);
  const svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#f1f5fb"/><stop offset=".46" stop-color="#f1f5fb"/><stop offset=".7" stop-color="#f1f5fb" stop-opacity="0"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#g)"/><rect y="560" width="${W}" height="70" fill="${MARINHO}"/>
    <path d="M1200 420 L1200 630 L1090 630 Z" fill="#026ddf"/>
    <g font-family="Arial,Helvetica,sans-serif">
    <text x="206" y="132" font-size="62" font-weight="800" fill="#05203f">FERBAN</text>
    <text x="208" y="164" font-size="21" font-weight="600" fill="#05203f" letter-spacing="1">USINAGEM E FERRAMENTARIA</text>
    <rect x="64" y="262" width="54" height="6" fill="#026ddf"/><text x="134" y="273" font-size="24" font-weight="700" fill="#0061c4">SERVIÇOS DE USINAGEM EM GERAL</text>
    <text x="62" y="362" font-size="76" font-weight="800" fill="#05203f">Com precisão e</text>
    <text x="62" y="444" font-size="76" font-weight="800" fill="#0061c4">qualidade.</text>
    <text x="64" y="506" font-size="27" fill="#05203f">Ferramentaria (CDR), dispositivos e usinagem</text>
    <text x="64" y="605" font-size="27" font-weight="600" fill="#fff">Indaiatuba - SP   |   (19) 97418-5393</text></g></svg>`);
  const marca = await sharp(selo).resize({ width: 128 }).toBuffer();
  await gravar(sharp({ create: { width: W, height: H, channels: 3, background: '#f1f5fb' } })
    .composite([{ input: foto, left: 406, top: 0 }, { input: svg }, { input: marca, left: 62, top: 48 }]).jpeg({ quality: 86, mozjpeg: true }), 'og-ferban.jpg');
}

(async () => {
  const selo = await fazerLogo();
  for (const [n, c] of Object.entries(FOTOS)) await salvar(n, c);
  await fazerOg(selo);
  console.log(gerados.length + ' arquivos, ' + (gerados.reduce((t, g) => t + fs.statSync(g).size, 0) / 1024).toFixed(0) + ' kB');
})();
