// Etiquetas y helpers puros para las fichas de proyecto.
// No importa fs: se usa tanto en el servidor como en el cliente.
import { t } from '../i18n/index.js';

/** Etiqueta de la categoría (`type` de la ficha) en el idioma pedido. */
export function categoryLabel(type, lang = 'es') {
	const labels = t(lang).categories;
	const key = (type || '').toLowerCase().trim();
	if (!key) return labels._default;
	return labels[key] ?? type;
}

/** Etiqueta del estado (`status` de la ficha, que se escribe en español). */
export function statusLabel(status, lang = 'es') {
	const key = (status || '').toLowerCase().trim();
	return t(lang).statuses[key] ?? status ?? '';
}

export function isInDevelopment(status) {
	return (status || '').toLowerCase().includes('desarrollo');
}

export function yearOf(date) {
	if (!date) return '';
	const parsed = new Date(date);
	return Number.isNaN(parsed.getTime()) ? '' : parsed.getFullYear().toString();
}
