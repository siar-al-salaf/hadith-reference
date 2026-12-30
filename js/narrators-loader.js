export async function loadAllNarrators() {
  const map = {};
  const list = [];
  const generations = [];

  try {
    const idxRes = await fetch('data/narrators/index.json', { cache: 'no-store' });
    if (!idxRes.ok) throw new Error('missing index');
    const idxData = await idxRes.json();
    const genDefs = idxData.generations || [];

    const results = await Promise.all(
      genDefs.map(async (gen) => {
        const res = await fetch(gen.path, { cache: 'no-store' });
        const items = res.ok ? await res.json() : [];
        return { gen, items: Array.isArray(items) ? items : [] };
      })
    );

    results.forEach(({ gen, items }) => {
      generations.push({
        ...gen,
        items,
        sha: null,
        dirty: false
      });

      items.forEach((n) => {
        const enriched = {
          ...n,
          _genId: gen.id,
          _genTitle: gen.title,
          _genPath: gen.path,
          _tierClass: gen.tierClass || ''
        };
        map[n.id] = enriched;
        list.push(enriched);
      });
    });

    return { map, list, generations, source: 'generations' };
  } catch {
    const res = await fetch('data/narrators/narrators.json', { cache: 'no-store' });
    const items = res.ok ? await res.json() : [];
    items.forEach((n) => {
      map[n.id] = n;
      list.push(n);
    });
    return { map, list, generations: [], source: 'legacy' };
  }
}

export function getNarratorTierClass(id, narrator) {
  if (id === 'prophet_muhammad') return 'tier-prophet';
  if (narrator?._tierClass) return narrator._tierClass;
  const gen = (narrator?.generation || '').trim();
  if (gen.includes('صحابي') || gen.includes('الصحابة')) return 'tier-sahabi';
  if (gen.includes('أتباع التابعين') || gen.includes('تابع التابعين')) return 'tier-atba';
  if (gen.includes('تابعي') || gen.includes('التابعين')) return 'tier-tabi';
  return 'tier-later';
}
