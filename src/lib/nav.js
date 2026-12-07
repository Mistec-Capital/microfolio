/**
 * Decisiones de navegación que dependen de la ruta actual.
 *
 * Se resuelven por `page.route.id` y no por `page.url.pathname` + `base`:
 * durante el prerender SvelteKit vuelve `base` relativo ('.', '..') para que
 * el HTML sea portable, y una comparación contra el pathname falla. Con base
 * `/microfolio` eso hacía que la home se prerenderizara como página interior
 * (nav de páginas, landing dentro del contenedor) y saltara al hidratar.
 *
 * Las rutas viven bajo `[[lang=lang]]`: el segmento de idioma se ignora.
 */
import { stripLangFromRouteId } from './i18n/index.js';

/** La landing es la única ruta que compone sus secciones a sangre. */
export function isHomeRoute(routeId) {
	return stripLangFromRouteId(routeId) === '/';
}

/** Un ítem de `siteConfig.navigation` está activo en su ruta y en las hijas. */
export function isActiveNav(routeId, href) {
	if (!routeId || !href || href.startsWith('#')) return false;
	const id = stripLangFromRouteId(routeId);
	if (href === '/') return id === '/';
	return id === href || id.startsWith(href + '/');
}
