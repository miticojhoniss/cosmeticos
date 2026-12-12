const { CATS, POL, bslug, q, all } = require('./_lib');
module.exports = async (req, res) => {
  const base = 'https://www.elizacosmeticos.online';
  const today = new Date().toISOString().slice(0, 10);
  const u = (loc, pri, freq, img) => `<url><loc>${base}${loc}</loc><lastmod>${today}</lastmod><changefreq>${freq}</changefreq><priority>${pri}</priority>${img ? `<image:image><image:loc>${img.replace(/&/g, '&amp;')}</image:loc></image:image>` : ''}</url>`;
  const F = 'produtos?select=slug,imagem_url&ativo=eq.true&order=id';
  const page = async (o) => { for (let a = 0; ; a++) { try { return await q(`${F}&offset=${o}&limit=1000`); } catch (e) { if (a >= 3) throw e; await new Promise((z) => setTimeout(z, 700 * (a + 1))); } } };
  let brands;
  try { brands = [...new Set((await all('v_marcas?select=marca')).map((r) => r.marca))]; } catch (e) { res.statusCode = 500; return res.end('erro'); }
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
  res.write(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n`);
  res.write([u('/', '1.0', 'daily'), ...CATS.map((c) => u('/' + c[0], '0.9', 'daily')), u('/marcas', '0.6', 'weekly'),
    ...brands.map((b) => u('/marca/' + bslug(b), '0.6', 'weekly')),
    ...Object.keys(POL).filter((k) => !['marcas', 'rastreio'].includes(k)).map((k) => u('/' + k, '0.3', 'monthly'))].join('\n') + '\n');
  try {
    for (let o = 0, done = false; !done; o += 4000) {
      const got = await Promise.all([0, 1, 2, 3].map((k) => page(o + k * 1000)));
      for (const d of got) { if (d.length) res.write(d.map((r) => u('/produto/' + r.slug, '0.8', 'weekly', r.imagem_url)).join('\n') + '\n'); if (d.length < 1000) { done = true; break; } }
    }
  } catch (e) { return res.destroy(e); }
  res.end('</urlset>');
};
