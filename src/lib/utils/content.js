// Lectura de Markdown con frontmatter, por idioma. Solo servidor (usa fs).
//
// Cada página o ficha tiene su original en español (`index.md`) y, opcionalmente,
// traducciones al lado (`index.en.md`, `index.it.md`). La traducción trae solo los
// campos de texto; el resto (fecha, coordenadas, tipo, estado…) sale del español.
// Si falta la traducción, se usa el español.
import { readFile } from 'fs/promises';
import { existsSync } from 'fs';
import { join } from 'path';
import { parse } from 'yaml';
import { marked } from 'marked';
import { DEFAULT_LOCALE } from '../i18n/index.js';

/** Separa frontmatter y cuerpo de un archivo Markdown. */
export function splitFrontmatter(raw) {
	const [, frontmatter = '', ...rest] = raw.split('---');
	return { metadata: parse(frontmatter) ?? {}, body: rest.join('---').trim() };
}

/** Ruta del archivo traducido: index.md → index.en.md. */
export function localizedFile(file, lang) {
	if (!lang || lang === DEFAULT_LOCALE) return file;
	return file.replace(/\.md$/, `.${lang}.md`);
}

/**
 * Lee `dir/file` en el idioma pedido. Devuelve { metadata, body, html, lang },
 * donde `lang` es el idioma que realmente se usó para el cuerpo.
 * Con `withBody: false` no convierte el Markdown (para listados).
 */
export async function readLocalizedMarkdown(dir, file, lang, { withBody = true } = {}) {
	const base = splitFrontmatter(await readFile(join(dir, file), 'utf-8'));
	let metadata = base.metadata;
	let body = base.body;
	let used = DEFAULT_LOCALE;

	const translatedPath = join(dir, localizedFile(file, lang));
	if (lang && lang !== DEFAULT_LOCALE && existsSync(translatedPath)) {
		try {
			const tr = splitFrontmatter(await readFile(translatedPath, 'utf-8'));
			metadata = { ...base.metadata, ...tr.metadata };
			if (tr.body) body = tr.body;
			used = lang;
		} catch (err) {
			console.warn(`Traducción inválida ${translatedPath}:`, err.message);
		}
	}

	return { metadata, body, html: withBody ? marked(body) : '', lang: used };
}
