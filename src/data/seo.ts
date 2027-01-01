// SEO por página. También lo usa scripts/prerender.mjs (mantener sincronizado con seo.json).
import seo from './seo.json';
export const SITE_URL = 'https://www.moline.com.ar';
export const homeSeo = seo.home;
export const unitSeo: Record<string, { title: string; description: string }> = seo.units;
export const pageSeo: Record<string, { title: string; description: string }> = (seo as any).pages ?? {};
