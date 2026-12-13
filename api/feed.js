const { SB, CATS, q } = require('./_lib');
const x = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c])).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '');
const plain = (t) => String(t || '').replace(/#+|\*\*+/g, ' ').replace(/\s+/g, ' ').trim();
const cut = (t, n) => (t.length > n ? t.slice(0, n).replace(/\s+\S*$/, '').replace(/[\s,;:+\-–]+$/, '') : t);
const gtinOk = (g) => { if (!/^\d{8}$|^\d{12,14}$/.test(g || '')) return false; const d = g.split('').map(Number); const c = d.pop(); let s = 0; d.reverse().forEach((v, i) => (s += v * (i % 2 ? 1 : 3))); return (10 - (s % 10)) % 10 === c; };
const NUM = { dois: 2, duas: 2, tres: 3, 'três': 3, quatro: 4, seis: 6 };
const packOf = (n) => {
  if (/\s\+\s|\be\s+condicionador|shampoo,|trio|duo|itens|produtos/i.test(n)) return 0;
  const pats = [/kit\s*c\s*\/\s*(\d+)\s*un/i, /kit\s+c\/\s*(\d+)/i, /^kit\s+0?(\d+)\s*(un)?\b/i, /\((\d+)\s*unidades\)/i, /(\d+)\s*pacotes/i, /\bcom\s+(\d+)\s+unidades\b(?!\s*de\s*\d)/i, /\b(\d+)\s+unidades(\s+de\s+\d+\w*\s*cada)?$/i, /kit\s+com\s+(\d+)\s+unidades/i, /com\s+(\d+)\s+unidades\s+de\s+\d/i, /\b(\d+)\s+unidades\s+com\s+\d/i];
  if (!/\bkit\b/i.test(n)) return 0;
  for (const r of pats) { const m = n.match(r); if (m) { const v = +m[1]; if (v >= 2 && v <= 12) return v; } }
  const w = n.match(/kit\s+(?:com\s+)?(dois|duas|tr[eê]s|quatro|seis)\b/i) || n.match(/kit\s*-\s*(\d+)\s/i);
  if (w) { const v = NUM[w[1].toLowerCase()] || +w[1]; if (v >= 2 && v <= 12) return v; }
  return 0;
};
const isBundle = (n) => /\bkit\b|\btrio\b|\bduo\b/i.test(n) || /(Loção Hidratante \d+ml \+ Cicaplast|Shaving Gel Nerk( Menthol)? \+ Shaving Cream|Grooming Capilar Nerk \+ Shaving|Blant Blindagem das Unhas Fibra de Nylon \+|Base Amarga \+ Gel Amargo|\(shampoo \+ Tratamento\))/i.test(n);
module.exports = async (req, res) => {
  const proto = req.headers['x-forwarded-proto'] || 'https';
  const base = 'https://www.elizacosmeticos.online';
  const F = 'produtos?select=id,slug,nome,marca,descricao,preco,estoque,imagem_url,imagens,sku,ean,categoria_id&ativo=eq.true&order=id';
  const page = async (o) => { for (let a = 0; ; a++) { try { return await q(`${F}&offset=${o}&limit=1000`); } catch (e) { if (a >= 3) throw e; await new Promise((z) => setTimeout(z, 700 * (a + 1))); } } };
  const item = (p) => {
      const cat = (CATS.find((c) => c[0] === p.categoria_id) || CATS[0])[1];
      const imgs = (p.imagens || []).map((f) => (/^https?:/.test(f) ? f : `${SB}/storage/v1/object/public/produtos/${f}`));
      const main = imgs[0] || p.imagem_url;
      const pack = packOf(p.nome);
      const bundle = !pack && isBundle(p.nome);
      const ship = Number(p.preco) >= 199 ? '0.00' : '19.90';
      const gtin = gtinOk(p.ean) && !/^17\d{12}$/.test(p.ean) ? p.ean : null;
      return `<item>
<g:id>${x(p.sku || 'UNI-' + p.id)}</g:id>
<g:title>${x(cut(p.nome, 150))}</g:title>
<g:description>${x(cut(plain(p.descricao) || p.nome, 1500))}</g:description>
<g:link>${x(`${base}/produto/${p.slug}`)}</g:link>
<g:image_link>${x(main)}</g:image_link>
${imgs.slice(1, 11).map((u) => `<g:additional_image_link>${x(u)}</g:additional_image_link>`).join('\n')}
<g:availability>${p.estoque > 0 ? 'in_stock' : 'out_of_stock'}</g:availability>
<g:price>${Number(p.preco).toFixed(2)} BRL</g:price>
<g:condition>new</g:condition>
<g:brand>${x(p.marca)}</g:brand>
${gtin ? `<g:gtin>${gtin}</g:gtin>` : '<g:identifier_exists>no</g:identifier_exists>'}
${bundle ? '<g:is_bundle>yes</g:is_bundle>' : ''}
${pack ? `<g:multipack>${pack}</g:multipack>` : ''}
<g:product_type>${x('Beleza > ' + cat)}</g:product_type>
<g:shipping><g:country>BR</g:country><g:service>PAC</g:service><g:price>${ship} BRL</g:price></g:shipping>
<g:shipping_weight>0.5 kg</g:shipping_weight>
</item>`.replace(/\n\n+/g, '\n');
  };
  let first;
  try { first = await page(0); } catch (e) { res.statusCode = 500; return res.end('erro'); }
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
  res.write(`<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">\n<channel>\n<title>Eliza Cosméticos</title>\n<link>${base}/</link>\n<description>Catálogo de produtos da Eliza Cosméticos</description>\n`);
  res.write(first.map(item).join('\n') + '\n');
  let done = first.length < 1000, o = 1000;
  try {
    while (!done) {
      const offs = [0, 1, 2, 3].map((k) => o + k * 1000);
      const got = await Promise.all(offs.map(page));
      for (const d of got) { if (d.length) res.write(d.map(item).join('\n') + '\n'); if (d.length < 1000) { done = true; break; } }
      o += 4000;
    }
  } catch (e) { return res.destroy(e); }
  res.end('</channel>\n</rss>');
};
