/**
 * Resolves a path inside `public/` against Vite's configured base, so the same
 * markup works when the app is mounted at `/` locally or under `/<repo>/` on
 * GitHub Pages.
 */
export const asset = (path) => `${import.meta.env.BASE_URL}${String(path).replace(/^\/+/, '')}`;

/** Router basename that mirrors the Vite base ('' when served from the root). */
export const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';
