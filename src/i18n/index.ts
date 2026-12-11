import es from './es';
import en from './en';

export type Lang = 'es' | 'en';
export const langs: Lang[] = ['es', 'en'];

export const t = (lang: Lang) => (lang === 'es' ? es : en);
export const other = (lang: Lang): Lang => (lang === 'es' ? 'en' : 'es');

export const homeUrl = (lang: Lang) => (lang === 'es' ? '/' : '/en/');
export const projectUrl = (lang: Lang, slug: string) =>
  lang === 'es' ? `/proyectos/${slug}/` : `/en/projects/${slug}/`;
