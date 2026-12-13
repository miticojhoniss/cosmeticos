const fs = require('fs');
const BRAND_ALIAS = {"closeup": "close-up", "deva-curl": "devacurl", "jay-luc": "jayluc", "kpro": "k-pro", "la-facon": "lafacon", "ob": "o-b", "oboticario": "o-boticario", "boticario": "o-boticario", "oh-my-cosmetics": "oh-my", "oui": "o-u-i", "pompom": "pom-pom", "rubyrose": "ruby-rose", "skin-1004": "skin1004", "treehut": "tree-hut", "alfaparf": "alfaparf-milano", "amend-cosmeticos": "amend", "belliz-company": "belliz", "cless-cosmeticos": "cless", "elseve-haircare": "l-oreal-paris", "loreal-paris-elseve": "l-oreal-paris", "genoma": "genomma", "johnson": "johnson-s", "johnson-johnson": "johnson-s", "johnson-baby": "johnson-s", "johnsons": "johnson-s", "karseel": "karseell", "kiss-ny": "kiss-new-york", "lattafa-perfumes": "lattafa", "mantecorp": "mantecorp-skincare", "mantecorp-farmasa": "mantecorp-skincare", "mood-care": "my-health", "moroccannoil": "moroccanoil", "richee": "richee-professional", "vizella": "vizzela", "vizzela-cosmeticos": "vizzela", "vult-cabelos": "vult", "vult-cosmetica": "vult", "vult-cosmeticos": "vult", "vult-hair": "vult", "wide-care": "widi-care", "loccitane": "l-occitane-au-bresil", "plax": "pupa", "negabella-store": "generico", "shophex": "generico", "beauty-pack": "wella-professionals", "unhas": "acemar", "hintz": "expressao-facial", "itely": "plattelli", "passion-comerci": "euro-parfum", "cara-da-riqueza": "biowell", "gross": "saforelle", "l-039occitane": "l-occitane-au-bresil", "elseve-l-039oreal": "l-oreal-paris", "johnson-039s-baby": "johnson-s", "hi-amp-dri": "hi-dri", "siage": "eudora-siage", "truss": "truss-professional", "cadiveu": "cadiveu-professional", "kiko": "kiko-milano", "bepantol-derma": "bepantol", "niely-gold": "niely", "cor-ton": "niely", "cor-e-ton": "niely", "tigi": "bed-head-tigi", "tigi-bed-head": "bed-head-tigi", "felps-professional": "felps", "keune-hair-cosmetics": "keune", "fran-by-francine-ehlke": "franciny-ehlke", "by-franciny-ehlke": "franciny-ehlke", "yellow-professional": "yellow", "aneethun-profissional": "aneethun", "ox": "ox-cosmeticos", "hanova-expert": "hanova", "apice-cosmeticos": "apice", "arvensis-cosmeticos-naturais": "arvensis", "ciclo": "ciclo-cosmeticos", "glatten-professional": "glatten", "vertix-professional": "vertix", "prohall-professional": "prohall", "plattelli-profissional": "plattelli", "jacques-janine": "jacques-janine-professionnel", "karen-bachini": "karen-bachini-beauty", "kamaleao": "kamaleao-color", "ada-tina": "ada-tina-italy", "alva-personal-care": "alva", "creamy-skincare": "creamy", "natura-tododia": "natura", "skelt-cosmetics": "skelt", "barbours-beauty": "barbour-s-beauty", "flores-e-vegetais": "flores-vegetais", "sebastian-professionnel": "sebastian-professional", "k-pro-profissional": "k-pro", "bc-bonacure": "schwarzkopf-professional", "victorias-secret": "victoria-s-secret", "victoria-secrets": "victoria-s-secret", "anthelios": "la-roche-posay", "acniben": "isdin", "aquaphor": "eucerin", "benzac": "dermotivin", "casting": "l-oreal-paris", "casting-creme-gloss": "l-oreal-paris", "cleany": "theraskin", "dercos": "vichy", "effaclar": "la-roche-posay", "gold": "salvatore", "gusttavo-lima": "embaixador", "hidradeep": "profuse", "kimberly-clark": "intimus", "labs-naos-do-brasil": "bioderma", "liftactiv": "vichy", "nutratopic": "isdin", "puriance": "profuse", "savoy": "monange", "stella-fustin": "stella-dustin", "tandy": "colgate", "ultimate-repair": "wella-professionals", "ureadin": "isdin", "venus": "gillette", "loreal-professionnel": "l-oreal-professionnel", "reach": "johnson-s", "schwarzkopf": "schwarzkopf-professional", "loreal-brasil": "l-oreal-paris", "loreal": "l-oreal-professionnel", "kerastase-professional": "kerastase", "boca-rosa-beauty": "boca-rosa", "bauny-cosmeticos": "bauny", "niely-do-brasil": "niely", "mari-maria": "mari-maria-makeup", "arvensis-cosmeticos": "arvensis", "yama-cosmeticos": "yama", "mq-hair": "mq-professional", "cenoura-e-bronze": "cenoura-bronze", "natura-cosmeticos": "natura", "myphios-professional": "myphios", "professional-trivitt": "trivitt", "nyx": "nyx-professional-makeup", "evallos": "evallos-professional", "ziel": "ziel-natural-cosmetics", "phallebeauty-cosmetics": "phallebeauty", "gama": "ga-ma-italy", "nina": "nina-makeup", "cheiro-dervas": "cheiro-d-ervas", "bloom": "bloom-cosmeticos", "noue-cosmeticos": "noue", "byem": "byem-beauty", "meilys": "meily-s", "dove-baby": "dove", "gillette-venus": "gillette", "boca-rosa-company-beauty": "boca-rosa", "eudora-glam": "eudora", "tabu-classico": "tabu", "laby-icekiss": "laby", "above-men": "above", "kert-phytogen": "kert", "banderas": "antonio-banderas", "melu-by-ruby-rose": "melu", "koleston-deluxe": "koleston", "be-belle-cosmetica-avancada": "be-belle", "mundo-condor": "condor", "k-secret-seoul": "k-secret", "sense": "sense-biologicus", "isla": "isla-unique-tan", "solingen": "edel-solingen", "itallian-color": "itallian-color-hairtech", "oral-nexter": "nexter", "secret-powder": "secret", "elseve": "l-oreal-paris", "imedia-excellence": "l-oreal-paris", "keraton": "kert", "jasmine": "jasmyne", "eurofarma": "oaz", "haleon": "sensodyne", "reckitt": "veet", "legrand": "allovita", "uniao-quimica": "genom", "ecotools": "real-techniques", "ache": "profuse", "colgate-palmolive": "colgate", "soling-professional": "soling", "sffumato-beauty": "sffumato", "evas-professional": "evas", "mind": "state-of-mind", "vv-love-kids": "vv-love", "uric-de-varens": "ulric-de-varens", "j-j": "johnson-s", "divcom-pharma": "dercutan", "laborene": "sallon-linda", "sh-rd": "n-p-p-e-", "mappel": "gino-canesten", "revitalift": "l-oreal-paris", "vt-cosmetcs": "vt-cosmetics"};
const path = require('path');
const { SB, CATS, POL, NOINDEX, bslug, esc, q, all, STORE } = require('./_lib');
const SLUG_ALIAS = require('./_slugs.json');
const POLHTML = require('./_pol.json');

let TPL = null;
const tpl = () => (TPL ||= fs.readFileSync(path.join(process.cwd(), 'app.html'), 'utf8'));
const SUF=' | Eliza Cosméticos';
function cutW(t,max){t=String(t).trim();if(t.length<=max)return t;let x=t.slice(0,max+1);const sp=x.lastIndexOf(' ');x=sp>10?x.slice(0,sp):t.slice(0,max);
 for(let k=0;k<3;k++)x=x.replace(/[\s,;:+\-–|/(]+$/,'').replace(/\s+(com|de|da|do|das|dos|e|para|em|a|o|à|ao|na|no|por|sem)$/i,'').replace(/\s+[A-Za-zÀ-ÿ]{1,2}$/,'');return x}
function fitTitle(main,suffix=SUF,max=60){main=String(main||'').replace(/\s+/g,' ').trim();
 if((main+suffix).length<=max)return main+suffix;if(main.length<=max)return main;
 if(/\s\+\s/.test(main))return cutW(main,max);
 let head=main,tail='';const sep=main.match(/^(.*\S)\s+[-–]\s+([^-–]{1,24})$/);
 if(sep){head=sep[1];tail=sep[2]}else{const w=main.split(' ');let k=w.length-1;tail=w[k];if(!/\d/.test(tail)&&k>0&&/\d/.test(w[k-1])&&(w[k-1]+' '+tail).length<=22){tail=w[k-1]+' '+tail;k--}head=w.slice(0,k).join(' ')}
 if(tail.length>24)return cutW(main,max);
 return cutW(head,max-tail.length-1)+' '+tail}

const brl = (v) => 'R$ ' + Number(v).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const plain = (t) => String(t || '').replace(/#+|\*\*+/g, ' ').replace(/\s+/g, ' ').trim();
const CAT_TITLE = { dermocosmeticos: 'Dermocosméticos Originais para Rosto e Corpo', 'protecao-solar': 'Protetor Solar Facial e Corporal', maquiagem: 'Maquiagem Original: Base, Batom e Máscara', cabelos: 'Produtos para Cabelo: Shampoo, Máscara e Óleo', 'corpo-banho': 'Hidratante Corporal, Sabonete e Óleo', infantil: 'Produtos para Mamãe e Bebê' };
const shipHtml = (v) => { const g = Number(v) >= 199; return `<div class="shipbox"><b>Entrega para todo o Brasil pelos Correios</b><ul><li><b>PAC:</b> ${g ? 'grátis' : 'R$ 19,90'}, 6 a 9 dias úteis</li><li><b>Sedex:</b> ${g ? 'grátis' : 'R$ 34,90'}, 2 a 4 dias úteis</li></ul><small>${g ? 'Este produto tem frete grátis. ' : 'Frete grátis em compras acima de R$ 199. '}Separação do pedido em 1 a 2 dias úteis; o prazo de entrega conta a partir da postagem. <a href="/frete">Política de frete</a></small></div>`; };
const cut = (t, n) => (t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : t);
let BRANDS = null, BRANDS_AT = 0;
let BCAT = null;
async function brands() {
  if (BRANDS && Date.now() - BRANDS_AT < 3600e3) return BRANDS;
  const rows = await all('v_marcas?select=marca,categoria_id,n');
  const m = new Map(), bc = {};
  for (const r of rows) { m.set(r.marca, (m.get(r.marca) || 0) + r.n); (bc[r.categoria_id] = bc[r.categoria_id] || []).push([r.marca, r.n]); }
  BRANDS = m; BCAT = bc; BRANDS_AT = Date.now();
  return m;
}
function page(base, { title, desc, canonical, image, jsonld = [], body = '', noindex = false, type = 'website' }) {
  let h = tpl();
  const T = esc(title), D = esc(desc);
  h = h.replace(/<title>[\s\S]*?<\/title>/, `<title>${T}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${D}">`)
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${esc(canonical)}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${T}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${D}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${esc(canonical)}">`)
    .replace(/<meta property="og:type" content="[^"]*">/, `<meta property="og:type" content="${type}">`)
    .replace(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${esc(image || base + '/assets/og.jpg?v=5')}">`);
  const extra = (noindex ? '<meta name="robots" content="noindex, follow">\n' : '<meta name="robots" content="index, follow, max-image-preview:large">\n') +
    jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n');
  h = h.replace('</head>', extra + '\n</head>');
  if (body) h = h.replace(/<main id="app">[\s\S]*?<\/main>/, `<main id="app">${body}</main>`);
  return h;
}
const org = (base) => ({
  '@context': 'https://schema.org', '@type': 'OnlineStore', '@id': base + '/#loja', name: STORE.name, legalName: STORE.legal, url: base + '/',
  logo: base + '/assets/logo.webp?v=5', image: base + '/assets/og.jpg?v=5', taxID: STORE.cnpj, email: STORE.email, telephone: STORE.phone,
  address: { '@type': 'PostalAddress', streetAddress: STORE.street, addressLocality: STORE.city, addressRegion: STORE.uf, postalCode: STORE.cep, addressCountry: 'BR' },
  contactPoint: { '@type': 'ContactPoint', telephone: STORE.phone, contactType: 'customer service', availableLanguage: 'Portuguese' },
});
const crumbs = (base, list) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: list.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: base + u })) });
const cardList = (rows) => `<div class="grid" id="g">${rows.map((p) => `<article class="card"><a class="thumb" href="/produto/${esc(p.slug)}">${p.imagem_url ? `<img src="${esc(p.imagem_url)}" alt="${esc(p.nome)}" loading="lazy" style="width:100%;height:100%;object-fit:contain;background:#fff">` : ''}</a><div class="info"><span class="brand">${esc(p.marca || '')}</span><a class="name" href="/produto/${esc(p.slug)}">${esc(p.nome)}</a><div class="price"><b>${brl(p.preco)}</b></div></div></article>`).join('')}</div>`;

module.exports = async (req, res) => {
  const proto = req.headers['x-forwarded-proto'] || 'https';
  const base = 'https://www.elizacosmeticos.online';
  const raw = String(req.query.p || '').replace(/^\/+|\/+$/g, '');
  const key = decodeURIComponent(raw.split('?')[0]);
  const send = (status, html, cache = 's-maxage=3600, stale-while-revalidate=86400') => {
    res.statusCode = status; res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.setHeader('Cache-Control', cache); res.end(html);
  };
  try {
    let m;
    if ((m = key.match(/^produto\/([a-z0-9-]+)$/))) {
      const [p] = await q(`produtos?select=id,slug,nome,titulo_seo,marca,descricao,preco,estoque,imagem_url,imagens,sku,ean,categoria_id&slug=eq.${encodeURIComponent(m[1])}&ativo=eq.true`);
      if (!p && !SLUG_ALIAS[m[1]]) {
        const [o] = await q(`produtos?select=slug&ativo=eq.true&limit=1&imagem_url=eq.${encodeURIComponent(SB + '/storage/v1/object/public/produtos/' + m[1] + '/1.webp')}`);
        if (o && o.slug !== m[1]) { res.statusCode = 301; res.setHeader('Location', '/produto/' + o.slug); res.setHeader('Cache-Control', 's-maxage=86400'); return res.end(); }
      }
      if (!p && SLUG_ALIAS[m[1]]) { res.statusCode = 301; res.setHeader('Location', '/produto/' + SLUG_ALIAS[m[1]]); res.setHeader('Cache-Control', 's-maxage=86400'); return res.end(); }
      if (!p) return send(404, page(base, { title: 'Produto não encontrado | Eliza Cosméticos', desc: 'Este produto não está mais disponível.', canonical: base + '/' + key, noindex: true }), 's-maxage=300');
      const cat = CATS.find((c) => c[0] === p.categoria_id) || CATS[0];
      const url = `${base}/produto/${p.slug}`;
      const imgs = (p.imagens || []).map((f) => `${SB}/storage/v1/object/public/produtos/${f}`);
      const d = plain(p.descricao);
      const resumo = d.replace(/^(O que (é|são)[^?]*\?|Para que serve[^?]*\?|Descrição)\s*/i, '').replace(/\s+(Benefícios|Como usar|Modo de uso|Advertências)\b[\s\S]*$/i, '');
      const desc = cut(resumo && resumo.length > 40 ? resumo : `${p.nome}${p.marca ? ' – ' + p.marca : ''}. Produto original com envio para todo o Brasil.`, 158);
      const prod = {
        '@context': 'https://schema.org', '@type': 'Product', name: p.nome, image: imgs.length ? imgs : [p.imagem_url].filter(Boolean),
        description: cut(d || p.nome, 4900), sku: p.sku || undefined, gtin13: p.ean && /^\d{13}$/.test(p.ean) ? p.ean : undefined,
        gtin: p.ean && /^\d{8,14}$/.test(p.ean) ? p.ean : undefined, brand: p.marca ? { '@type': 'Brand', name: p.marca } : undefined, category: cat[1],
        offers: {
          '@type': 'Offer', url, priceCurrency: 'BRL', price: Number(p.preco).toFixed(2), itemCondition: 'https://schema.org/NewCondition',
          availability: p.estoque > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock', seller: { '@id': base + '/#loja' },
          shippingDetails: { '@type': 'OfferShippingDetails', shippingRate: { '@type': 'MonetaryAmount', value: Number(p.preco) >= 199 ? 0 : 19.9, currency: 'BRL' },
            shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'BR' },
            deliveryTime: { '@type': 'ShippingDeliveryTime', handlingTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 2, unitCode: 'DAY' }, transitTime: { '@type': 'QuantitativeValue', minValue: 2, maxValue: 9, unitCode: 'DAY' } } },
          hasMerchantReturnPolicy: { '@type': 'MerchantReturnPolicy', applicableCountry: 'BR', returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow', merchantReturnDays: 7, returnMethod: 'https://schema.org/ReturnByMail', returnFees: 'https://schema.org/FreeReturn' },
        },
      };
      const relB = p.marca ? await q(`produtos?select=slug,nome,marca,preco,imagem_url&marca=eq.${encodeURIComponent(p.marca)}&ativo=eq.true&id=neq.${p.id}&limit=4`) : [];
      const relC = await q(`produtos?select=slug,nome,marca,preco,imagem_url&categoria_id=eq.${p.categoria_id}&ativo=eq.true&id=neq.${p.id}&order=id&limit=8&offset=${p.id % 200}`);
      const seen = new Set(relB.map((r) => r.slug)); const rel = relB.concat(relC.filter((r) => !seen.has(r.slug))).slice(0, 8);
      const body = `<section class="band"><div class="wrap"><nav class="crumb"><a href="/">Início</a> › <a href="/${cat[0]}">${esc(cat[1])}</a>${p.marca ? ` › <a href="/marca/${bslug(p.marca)}">${esc(p.marca)}</a>` : ''}</nav>
<div class="pdp"><div>${imgs[0] || p.imagem_url ? `<img src="${esc(imgs[0] || p.imagem_url)}" alt="${esc(p.nome)}" style="width:100%;max-width:520px;aspect-ratio:1;object-fit:contain;background:#fff;border-radius:20px">` : ''}</div>
<div><span class="brand">${esc(p.marca || cat[1])}</span><h1>${esc(p.nome)}</h1><div class="price"><div class="big">${brl(p.preco)}</div></div>${Math.min(6,Math.floor(p.preco/10))>1?`<p class="pix">ou ${Math.min(6,Math.floor(p.preco/10))}x de ${brl(p.preco/Math.min(6,Math.floor(p.preco/10)))} sem juros no cartão</p>`:''}${shipHtml(p.preco)}
<h2 style="font-size:22px">Descrição</h2><p>${esc(cut(d, 1500))}</p></div></div></div></section>${rel.length ? `<section class="band"><div class="wrap"><h2>Você também pode gostar</h2>${cardList(rel)}${p.marca ? `<p><a href="/marca/${bslug(p.marca)}">Ver todos os produtos ${esc(p.marca)}</a> · <a href="/${cat[0]}">Ver tudo em ${esc(cat[1])}</a></p>` : ''}</div></section>` : ''}`;
      return send(200, page(base, { title: `${String(p.nome).replace(/\s+/g, ' ').trim()} | Eliza Cosméticos`, desc, canonical: url, image: imgs[0] || p.imagem_url, type: 'product', body,
        jsonld: [org(base), prod, crumbs(base, [['Início', '/'], [cat[1], '/' + cat[0]], ...(p.marca ? [[p.marca, '/marca/' + bslug(p.marca)]] : []), [p.nome, '/produto/' + p.slug]])] }));
    }
    const cat = CATS.find((c) => c[0] === key);
    if (cat) {
      await brands();
      const bc = BCAT[cat[0]] || [], total = bc.reduce((a, x) => a + x[1], 0);
      const allRows = await q(`produtos?select=slug,nome,marca,preco,imagem_url&categoria_id=eq.${cat[0]}&ativo=eq.true&order=id&limit=348`);
      const rows = allRows.slice(0, 48), rest = allRows.slice(48);
      const marcasCat = bc.map((x) => x[0]).sort((a, b) => a.localeCompare(b, 'pt'));
      const body = `<section class="band"><div class="wrap"><nav class="crumb"><a href="/">Início</a> › ${esc(cat[1])}</nav><div class="sec-h"><h1 style="font-size:34px;margin:0">${esc(cat[1])}</h1></div><p class="pix">${esc(cat[2])} São ${total} produtos originais de ${marcasCat.length} marcas, com envio para todo o Brasil.</p>${cardList(rows)}${rest.length ? `<h2>Mais produtos de ${esc(cat[1])}</h2><ul class="seo-list">${rest.map((r) => `<li><a href="/produto/${esc(r.slug)}">${esc(r.nome)}</a></li>`).join('')}</ul>` : ''}<h2>Marcas de ${esc(cat[1])}</h2><p class="seo-brands">${marcasCat.map((b) => `<a href="/marca/${bslug(b)}">${esc(b)}</a>`).join(' · ')}</p></div></section>`;
      return send(200, page(base, { title: fitTitle(CAT_TITLE[cat[0]] || `${cat[1]} originais`), desc: cut(cat[2] + ' Compre na Eliza Cosméticos.', 158), canonical: `${base}/${cat[0]}`, body,
        jsonld: [org(base), crumbs(base, [['Início', '/'], [cat[1], '/' + cat[0]]]), { '@context': 'https://schema.org', '@type': 'CollectionPage', name: cat[1], url: `${base}/${cat[0]}`, mainEntity: { '@type': 'ItemList', itemListElement: rows.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${base}/produto/${p.slug}` })) } }] }));
    }
    if ((m = key.match(/^marca\/([a-z0-9-]+)$/))) {
      const b = [...(await brands()).keys()].find((x) => bslug(x) === m[1]);
      if (!b && BRAND_ALIAS[m[1]]) { res.statusCode = 301; res.setHeader('Location', '/marca/' + BRAND_ALIAS[m[1]]); res.setHeader('Cache-Control', 's-maxage=86400'); return res.end(); }
      if (!b) return send(404, page(base, { title: 'Marca não encontrada | Eliza Cosméticos', desc: 'Marca não encontrada.', canonical: base + '/' + key, noindex: true }), 's-maxage=300');
      const nb = BRANDS.get(b) || 0;
      const allB = await q(`produtos?select=slug,nome,marca,preco,imagem_url&marca=eq.${encodeURIComponent(b)}&ativo=eq.true&order=id&limit=348`);
      const rows = allB.slice(0, 48), restB = allB.slice(48);
      const body = `<section class="band"><div class="wrap"><nav class="crumb"><a href="/">Início</a> › <a href="/marcas">Marcas</a> › ${esc(b)}</nav><div class="sec-h"><h1 style="font-size:34px;margin:0">${esc(b)}</h1></div><p class="pix">${nb} produto${nb > 1 ? 's' : ''} ${esc(b)} originais na Eliza Cosméticos, com envio para todo o Brasil.</p>${cardList(rows)}${restB.length ? `<h2>Mais produtos ${esc(b)}</h2><ul class="seo-list">${restB.map((r) => `<li><a href="/produto/${esc(r.slug)}">${esc(r.nome)}</a></li>`).join('')}</ul>` : ''}</div></section>`;
      return send(200, page(base, { title: fitTitle(`${b}: produtos originais`), desc: cut(`Compre produtos ${b} originais na Eliza Cosméticos: ${rows.slice(0, 3).map((r) => r.nome).join(', ')}. Envio para todo o Brasil.`, 158), canonical: `${base}/marca/${m[1]}`, body,
        jsonld: [org(base), crumbs(base, [['Início', '/'], ['Marcas', '/marcas'], [b, '/marca/' + m[1]]])] }));
    }
    if (key === '') {
      const cats = await Promise.all(CATS.map((c) => q(`produtos?select=slug,nome,marca,preco,imagem_url&categoria_id=eq.${c[0]}&ativo=eq.true&order=id&limit=12`)));
      const bm = await brands(); const total = [...bm.values()].reduce((a, b) => a + b, 0);
      const top = [...bm.entries()].sort((a, b) => b[1] - a[1]).slice(0, 40).map(([b]) => b).sort((a, b) => a.localeCompare(b, 'pt'));
      // Mesmo layout da página de início do app (banner, categorias, vitrines), para não "piscar" uma tela diferente antes do JavaScript carregar.
      const story = (tpl().match(/function storyBlock\(\)\{return `([\s\S]*?)`\}/) || [, ''])[1];
      const card2 = (p) => `<article class="card"><a class="thumb" href="/produto/${esc(p.slug)}" aria-label="Ver ${esc(p.nome)}">${p.imagem_url ? `<img src="${esc(p.imagem_url)}" alt="${esc(p.nome)}" loading="lazy" style="width:100%;height:100%;object-fit:contain;background:#fff">` : ''}</a><div class="info">${p.marca ? `<a class="brand" href="/marca/${bslug(p.marca)}">${esc(p.marca)}</a>` : '<span class="brand"></span>'}<a class="name" href="/produto/${esc(p.slug)}">${esc(p.nome)}</a><div class="price"><b>${brl(p.preco)}</b></div><button class="add" type="button">Adicionar</button></div></article>`;
      const body = `<h1 style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Eliza Cosméticos: dermocosméticos, maquiagem e cuidados capilares originais</h1><a class="banner" href="/cabelos"><img src="/assets/banner-capilares.webp" alt="Confira a coleção Cuidados Capilares" width="2000" height="719" fetchpriority="high"></a>` +
        `<section class="band" style="padding-bottom:0"><div class="wrap"><div class="sec-h"><h2>Compre por categoria</h2></div><div class="tiles">${CATS.map((c, i) => { const p = cats[i].find((x) => x.imagem_url); return `<a class="tile" href="/${c[0]}"><span class="ti">${p ? `<img src="${esc(p.imagem_url)}" alt="" loading="lazy">` : ''}</span><b>${esc(c[1])}</b></a>`; }).join('')}</div></div></section>` +
        CATS.map((c, i) => `<section class="band"><div class="wrap"><div class="sec-h"><h2>${esc(c[1])}</h2><a href="/${c[0]}">Ver todos →</a></div><div class="row">${cats[i].map(card2).join('')}</div></div></section>${c[0] === 'maquiagem' ? story : ''}`).join('') +
        `<section class="band"><div class="wrap"><p class="pix">Loja de cosméticos em Limeira/SP com mais de ${Math.floor(total / 100) * 100} produtos originais de ${bm.size} marcas, como Vichy, La Roche-Posay, CeraVe, Eucerin, L'Oréal, Wella e Kérastase. Envio para todo o Brasil, frete grátis acima de R$ 199 e parcelamento em até 6x sem juros.</p><h2><a href="/marcas">Marcas</a></h2><p class="seo-brands">${top.map((b) => `<a href="/marca/${bslug(b)}">${esc(b)}</a>`).join(' · ')}</p></div></section>`;
      const site = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': base + '/#site', name: STORE.name, url: base + '/', inLanguage: 'pt-BR', publisher: { '@id': base + '/#loja' },
        potentialAction: { '@type': 'SearchAction', target: { '@type': 'EntryPoint', urlTemplate: base + '/busca?q={search_term_string}' }, 'query-input': 'required name=search_term_string' } };
      return send(200, page(base, { title: 'Eliza Cosméticos | Dermocosméticos, Maquiagem e Cabelos', desc: `Mais de ${Math.floor(total / 100) * 100} produtos originais de dermocosméticos, protetor solar, maquiagem e cuidados capilares. Envio para todo o Brasil e até 6x sem juros.`, canonical: base + '/', body, jsonld: [org(base), site] }));
    }
    if (key === 'marcas') {
      const bm = await brands(); const list = [...bm.entries()].sort((a, b) => a[0].localeCompare(b[0], 'pt'));
      const body = `<section class="band"><div class="wrap"><nav class="crumb"><a href="/">Início</a> › Marcas</nav><h1>Todas as marcas</h1><p class="pix">${list.length} marcas originais de dermocosméticos, maquiagem, cabelos e corpo na Eliza Cosméticos.</p><ul class="seo-list">${list.map(([b, n]) => `<li><a href="/marca/${bslug(b)}">${esc(b)}</a> (${n})</li>`).join('')}</ul></div></section>`;
      return send(200, page(base, { title: 'Todas as marcas | Eliza Cosméticos', desc: cut(`Conheça as ${list.length} marcas originais da Eliza Cosméticos: ${list.slice(0, 12).map(([b]) => b).join(', ')} e muito mais.`, 158), canonical: base + '/marcas', body,
        jsonld: [org(base), crumbs(base, [['Início', '/'], ['Marcas', '/marcas']])] }));
    }
    if (POL[key]) {
      const body = key !== 'rastreio' && POLHTML[key] ? POLHTML[key].split('__HOST__').join(esc(req.headers['x-forwarded-host'] || req.headers.host)) : '';
      return send(200, page(base, { title: fitTitle(POL[key]), desc: `${POL[key]} da Eliza Cosméticos e Presentes, CNPJ ${STORE.cnpj}, ${STORE.city}/${STORE.uf}.`, canonical: `${base}/${key}`, jsonld: [org(base)], noindex: key === 'rastreio', body }));
    }
    if (NOINDEX.has(key)) {
      return send(200, page(base, { title: 'Eliza Cosméticos', desc: 'Eliza Cosméticos', canonical: `${base}/${key}`, noindex: true }), 'no-store');
    }
    return send(404, page(base, { title: 'Página não encontrada | Eliza Cosméticos', desc: 'Página não encontrada.', canonical: base + '/' + key, noindex: true }), 's-maxage=300');
  } catch (e) {
    return send(200, tpl(), 'no-store');
  }
};
