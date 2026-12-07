// Idioma de la página actual, reactivo, para usar en componentes.
import { page } from '$app/state';
import { langFromParams, langFromPathname, localizePath, t } from './index.js';

/**
 * Devuelve getters reactivos: `i18n.lang`, `i18n.m` (diccionario) y
 * `i18n.href('/projects')` (ruta con prefijo de idioma, sin base).
 */
export function useI18n() {
	return {
		get lang() {
			return page.params?.lang ? langFromParams(page.params) : langFromPathname(page.url?.pathname);
		},
		get m() {
			return t(this.lang);
		},
		href(path) {
			return localizePath(path, this.lang);
		}
	};
}
