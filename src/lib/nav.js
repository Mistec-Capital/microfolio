/**
 * Decisiones de navegación que dependen de la ruta actual.
 *
 * Se resuelven por `page.route.id` y no por `page.url.pathname` + `base`:
 * durante el prerender SvelteKit vuelve `base` relativo ('.', '..') para que
 * el HTML sea portable, y una comparación contra el pathname falla. Con base
 * `/microfolio` eso hacía que la home se prerenderizara como página interior
 * (nav de páginas, landing dentro del contenedor) y saltara al hidratar.
 */

/** La landing es la única ruta que compone sus secciones a sangre. */
export function isHomeRoute(routeId) {
	return routeId === '/';
}

/** Un ítem de `siteConfig.navigation` está activo en su ruta y en las hijas. */
export function isActiveNav(routeId, href) {
	if (!routeId || !href || href.startsWith('#')) return false;
	if (href === '/') return routeId === '/';
	return routeId === href || routeId.startsWith(href + '/');
}
