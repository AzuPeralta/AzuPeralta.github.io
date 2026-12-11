/**
 * Datos de cada tarjeta que no dependen del idioma.
 * Los textos están en src/i18n/es.ts y src/i18n/en.ts, con la misma clave (slug).
 */
export type Tech =
  | 'python' | 'pandas' | 'sql' | 'oracle' | 'postgresql' | 'jupyter' | 'gitlab' | 'claude'
  | 'react' | 'vite' | 'eslint' | 'javascript' | 'java' | 'springboot' | 'hibernate'
  | 'googlesheets' | 'githubpages' | 'superset' | 'typescript' | 'githubactions' | 'git' | 'github' | 'astro';

export type ProjectSlug =
  | 'ministerio'
  | 'palabras-encadenadas'
  | 'api-productos'
  | 'poo2'
  | 'confirmacion-de-asistencia';

export interface ProjectMeta {
  slug: ProjectSlug;
  /** Color de fondo de la tarjeta y de la página del proyecto */
  color: string;
  /** Año que se muestra en la tarjeta. Vacío = no se muestra. */
  year: string;
  techs: Tech[];
  links: { code?: { label: string; url: string }[]; demo?: string };
  /** Ruta a una captura en public/ (por ejemplo '/img/palabras.png'). Sin captura se usa la ilustración. */
  image?: string;
}

export const projects: ProjectMeta[] = [
  {
    slug: 'ministerio',
    color: '#F1E8D8',
    year: '', // el período ya figura en Experiencia
    techs: ['python', 'pandas', 'sql', 'oracle', 'postgresql', 'jupyter', 'gitlab', 'claude'],
    links: {},
  },
  {
    slug: 'palabras-encadenadas',
    color: '#F2E66B',
    year: '2026',
    techs: ['react', 'vite', 'javascript', 'eslint'],
    links: {
      code: [{ label: 'unq-ui-mariela-peralta-trabajo-final', url: 'https://github.com/AzuPeralta/unq-ui-mariela-peralta-trabajo-final' }],
      // demo: 'TODO',
    },
  },
  {
    slug: 'api-productos',
    color: '#8FD3A6',
    year: '2024',
    techs: ['java', 'springboot', 'hibernate', 'postgresql', 'react'],
    links: {
      code: [
        { label: 'java-crud-apirest', url: 'https://github.com/AzuPeralta/java-crud-apirest' },
        { label: 'REACT-Listado-de-productos', url: 'https://github.com/AzuPeralta/REACT-Listado-de-productos' },
      ],
    },
  },
  {
    slug: 'poo2',
    color: '#94B8F5',
    year: '2026',
    techs: ['java'],
    links: {
      code: [{ label: 'unqui-poo2-peralta', url: 'https://github.com/AzuPeralta/unqui-poo2-peralta' }],
    },
  },
  {
    slug: 'confirmacion-de-asistencia',
    color: '#F4A99B',
    year: '', // TODO: año del evento
    techs: ['react', 'vite', 'googlesheets', 'githubpages'],
    links: {},
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
