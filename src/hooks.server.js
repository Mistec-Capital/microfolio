import { langFromParams, langFromPathname } from '$lib/i18n/index.js';

/** Pone el idioma de la página en <html lang>, también en el HTML prerenderizado. */
export async function handle({ event, resolve }) {
	const lang = event.params?.lang
		? langFromParams(event.params)
		: langFromPathname(event.url.pathname);
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', lang)
	});
}
