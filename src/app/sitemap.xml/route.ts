import { listPress } from '@/lib/press';

export function GET() {
  const base = 'https://erigea-loisirs.com';
  const langBase = `${base}/fr`;
  const items = listPress('fr');
  const urls = [
    `${langBase}`,
    `${langBase}/press`,
    // Inclure uniquement les communiqués internes (sans externalUrl)
    ...items.filter((p) => !p.externalUrl).map((p) => `${langBase}/press/${p.slug}`),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `<url><loc>${u}</loc></url>`)
    .join('\n')}\n</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
