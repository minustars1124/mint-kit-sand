import DiscList from '../../assets/json/discs.json';

const SITE_URL = 'https://mintkitsand.com';
// ページを追加した時はここにも追加する（作品詳細は discs.json から自動で追加される）
const PAGES = ['/', '/about/', '/disc/', '/music/', '/events/', '/contact/'];

export default defineEventHandler((event) => {
  const paths = [...PAGES, ...DiscList.items.map(disc => `/disc/${disc.id}/`)];
  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8');
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...paths.map(path => `  <url><loc>${SITE_URL}${path}</loc></url>`),
    '</urlset>',
  ].join('\n') + '\n';
});
