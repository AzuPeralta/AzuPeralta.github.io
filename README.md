# azuperalta.github.io

Portfolio de Mariela (Azu) Peralta, desarrolladora orientada a datos. En español (`/`) y en inglés (`/en/`).

Hecho con [Astro](https://astro.build/) y publicado en GitHub Pages con GitHub Actions.

## Cómo correrlo

Requiere Node 22.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

## Dónde está cada cosa

| Qué querés cambiar | Archivo |
| --- | --- |
| Textos en español | `src/i18n/es.ts` |
| Textos en inglés | `src/i18n/en.ts` |
| Mail, LinkedIn, CV | `src/data/site.ts` |
| Proyectos: color, tecnologías, links, captura | `src/data/projects.ts` |
| Ilustraciones de las tarjetas | `src/components/Illustration.astro` |
| Colores y tipografías | `src/styles/global.css` |

Los links vacíos en `src/data/site.ts` no se muestran en el sitio publicado. Con `npm run dev` aparecen como "pendiente".

Para sumar una captura a un proyecto, guardala en `public/img/` y poné `image: '/img/archivo.png'` en ese proyecto.

## Publicación

Cada push a `main` corre `.github/workflows/deploy.yml`, que construye el sitio y lo publica en GitHub Pages.
En el repo, **Settings → Pages → Source** tiene que estar en **GitHub Actions**.
