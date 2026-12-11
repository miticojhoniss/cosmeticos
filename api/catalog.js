const { q } = require('./_lib');
const PART = 8000;
const PFX = 'https://wilralriqtfvklgyjlef.supabase.co/storage/v1/object/public/produtos/';
module.exports = async (req, res) => {
  const part = Math.max(0, parseInt(req.query.part || '0', 10) || 0);
  try {
    let rows = [];
    for (let o = part * PART; o < (part + 1) * PART; o += 1000) {
      const d = await q(`produtos?select=id,slug,categoria_id,marca,nome,preco,preco_antigo,estoque,imagem_url&ativo=eq.true&order=id&offset=${o}&limit=1000`);
      rows = rows.concat(d);
      if (d.length < 1000) break;
    }
    const brands = [], bi = new Map();
    const out = rows.map((r) => {
      let b = -1;
      if (r.marca) { if (!bi.has(r.marca)) { bi.set(r.marca, brands.length); brands.push(r.marca); } b = bi.get(r.marca); }
      let img = r.imagem_url || '';
      if (img.startsWith(PFX)) img = img.slice(PFX.length);
      if (img === r.slug + '/1.webp') img = 1;
      return [r.id, r.slug, r.categoria_id, b, r.nome, +r.preco, +r.preco_antigo || 0, r.estoque, img];
    });
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=1800, stale-while-revalidate=86400');
    res.end(JSON.stringify({ more: rows.length === PART, brands, rows: out }));
  } catch (e) {
    res.statusCode = 502; res.end('{"error":1}');
  }
};
