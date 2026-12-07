/**
 * Idiomas del sitio. El español es el idioma por defecto y vive en la raíz
 * (`/projects`); inglés e italiano llevan prefijo (`/en/projects`, `/it/projects`).
 * Las rutas están bajo `src/routes/[[lang=lang]]/`.
 */
import { messages } from './messages.js';

export const LOCALES = ['es', 'en', 'it'];
export const DEFAULT_LOCALE = 'es';

/** Prefijos de URL (todos menos el idioma por defecto). */
export const PREFIXED_LOCALES = LOCALES.filter((l) => l !== DEFAULT_LOCALE);

export const LOCALE_NAMES = { es: 'Español', en: 'English', it: 'Italiano' };
export const OG_LOCALES = { es: 'es_AR', en: 'en_US', it: 'it_IT' };

export function isLocale(value) {
	return LOCALES.includes(value);
}

/** Idioma a partir de los params de la ruta (`params.lang` falta en español). */
export function langFromParams(params) {
	return isLocale(params?.lang) ? params.lang : DEFAULT_LOCALE;
}

/**
 * Idioma a partir de un pathname, para cuando no hay params (página de error).
 * Mira los dos primeros segmentos para tolerar un base path de un nivel.
 */
export function langFromPathname(pathname) {
	const segs = (pathname || '').split('/').filter(Boolean).slice(0, 2);
	return segs.find((s) => PREFIXED_LOCALES.includes(s)) ?? DEFAULT_LOCALE;
}

/** Diccionario del idioma (español si no se reconoce). */
export function t(lang) {
	return messages[isLocale(lang) ? lang : DEFAULT_LOCALE];
}

/**
 * Antepone el prefijo de idioma a una ruta interna ('/projects' → '/en/projects').
 * Las anclas y las URLs externas no se tocan.
 */
export function localizePath(path, lang) {
	if (!path || !path.startsWith('/')) return path;
	if (!isLocale(lang) || lang === DEFAULT_LOCALE) return path;
	return path === '/' ? `/${lang}/` : `/${lang}${path}`;
}

/** Quita el segmento de idioma del id de ruta: '/[[lang=lang]]/projects' → '/projects'. */
export function stripLangFromRouteId(routeId) {
	if (!routeId) return routeId;
	const stripped = routeId.replace(/^\/\[\[lang=lang\]\]/, '');
	return stripped === '' ? '/' : stripped;
}

/**
 * Ruta (sin base ni idioma) de la página actual, armada desde el id de ruta y
 * sus params: '/[[lang=lang]]/projects/[slug]' + {slug:'gou'} → '/projects/gou'.
 * No depende del base path, que durante el prerender es relativo.
 */
export function pathFromRoute(routeId, params = {}) {
	const id = stripLangFromRouteId(routeId);
	if (!id) return null;
	return id.replace(/\[\.{0,3}([a-z_]+)(?:=[a-z_]+)?\]/gi, (_, name) => params[name] ?? '');
}
