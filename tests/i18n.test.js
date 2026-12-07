import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
	langFromParams,
	langFromPathname,
	localizePath,
	pathFromRoute,
	stripLangFromRouteId,
	t
} from '../src/lib/i18n/index.js';
import { messages } from '../src/lib/i18n/messages.js';
import { categoryLabel, statusLabel } from '../src/lib/utils/categories.js';
import { isHomeRoute, isActiveNav } from '../src/lib/nav.js';

test('el español va sin prefijo; inglés e italiano con prefijo', () => {
	assert.equal(localizePath('/projects', 'es'), '/projects');
	assert.equal(localizePath('/projects', 'en'), '/en/projects');
	assert.equal(localizePath('/', 'it'), '/it/');
	assert.equal(localizePath('/', 'es'), '/');
	assert.equal(localizePath('#contacto', 'en'), '#contacto');
});

test('el idioma sale de los params o del pathname', () => {
	assert.equal(langFromParams({ lang: 'en' }), 'en');
	assert.equal(langFromParams({}), 'es');
	assert.equal(langFromParams({ lang: 'fr' }), 'es');
	assert.equal(langFromPathname('/it/projects/gou/'), 'it');
	assert.equal(langFromPathname('/microfolio/en/map/'), 'en');
	assert.equal(langFromPathname('/projects/encarnahora/'), 'es');
});

test('la ruta actual se arma desde el id de ruta, sin idioma', () => {
	assert.equal(stripLangFromRouteId('/[[lang=lang]]'), '/');
	assert.equal(stripLangFromRouteId('/[[lang=lang]]/projects'), '/projects');
	assert.equal(
		pathFromRoute('/[[lang=lang]]/projects/[slug]', { slug: 'gou', lang: 'en' }),
		'/projects/gou'
	);
	assert.equal(pathFromRoute('/[[lang=lang]]', {}), '/');
	assert.equal(pathFromRoute(null, {}), null);
});

test('la navegación ignora el segmento de idioma', () => {
	assert.equal(isHomeRoute('/[[lang=lang]]'), true);
	assert.equal(isHomeRoute('/[[lang=lang]]/projects'), false);
	assert.equal(isActiveNav('/[[lang=lang]]/projects/[slug]', '/projects'), true);
	assert.equal(isActiveNav('/[[lang=lang]]', '/'), true);
});

test('categorías y estados se traducen', () => {
	assert.equal(categoryLabel('gobierno-digital', 'en'), 'Digital government');
	assert.equal(categoryLabel('juegos', 'it'), 'Giochi');
	assert.equal(categoryLabel('', 'it'), 'Progetto');
	assert.equal(statusLabel('en desarrollo', 'en'), 'In development');
	assert.equal(statusLabel('entregado', 'it'), 'Consegnato');
	assert.equal(statusLabel('activo'), 'Activo');
	assert.equal(t('xx'), messages.es);
});

/** Claves (con forma) de un diccionario, para comparar idiomas. */
function shape(obj, prefix = '') {
	return Object.entries(obj).flatMap(([k, v]) => {
		const key = prefix + k;
		if (Array.isArray(v)) return [`${key}[${v.length}]`];
		if (v && typeof v === 'object') return shape(v, key + '.');
		return [`${key}:${typeof v}`];
	});
}

test('los tres diccionarios tienen las mismas claves', () => {
	const es = shape(messages.es).sort();
	assert.deepEqual(shape(messages.en).sort(), es);
	assert.deepEqual(shape(messages.it).sort(), es);
});
