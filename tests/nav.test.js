import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isHomeRoute, isActiveNav } from '../src/lib/nav.js';

// La decisión se toma por `page.route.id`, no por pathname + base: durante el
// prerender SvelteKit vuelve `base` relativo ('.', '..') y la comparación con el
// pathname falla (la home se renderizaba como página interior con base /microfolio).
test('isHomeRoute reconoce la landing solo por el id de ruta', () => {
	assert.equal(isHomeRoute('/'), true);
	assert.equal(isHomeRoute('/projects'), false);
	assert.equal(isHomeRoute('/projects/[slug]'), false);
	assert.equal(isHomeRoute(null), false);
	assert.equal(isHomeRoute(undefined), false);
});

test('isActiveNav marca la sección actual y sus hijas', () => {
	assert.equal(isActiveNav('/projects', '/projects'), true);
	assert.equal(isActiveNav('/projects/[slug]', '/projects'), true);
	assert.equal(isActiveNav('/list', '/projects'), false);
	assert.equal(isActiveNav('/about', '/about'), true);
});

test('isActiveNav nunca marca Inicio fuera de la home ni las anclas', () => {
	assert.equal(isActiveNav('/projects', '/'), false);
	assert.equal(isActiveNav('/', '/'), true);
	assert.equal(isActiveNav('/', '#contacto'), false);
	assert.equal(isActiveNav(null, '/projects'), false);
});
