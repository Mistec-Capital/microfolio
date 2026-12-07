/** Segmento opcional de idioma: /en/… y /it/…; el español va sin prefijo. */
export function match(param) {
	return param === 'en' || param === 'it';
}
