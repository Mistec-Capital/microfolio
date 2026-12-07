import { readdir } from 'fs/promises';
import { existsSync } from 'fs';
import { join } from 'path';
import { readLocalizedMarkdown } from './content.js';

// Get base path from environment - same logic as svelte.config.js
const basePath =
	process.env.CUSTOM_DOMAIN === 'true'
		? ''
		: process.env.NODE_ENV === 'production'
			? '/microfolio'
			: '';

export const PROJECTS_DIR = join(process.cwd(), 'content/projects');

/** Carpetas de proyectos (una por ficha). */
export async function listProjectSlugs() {
	const folders = await readdir(PROJECTS_DIR);
	return folders.filter(
		(f) =>
			!f.startsWith('.') && !f.endsWith('.zip') && existsSync(join(PROJECTS_DIR, f, 'index.md'))
	);
}

/** Todas las fichas en el idioma pedido, de la más nueva a la más vieja. */
export async function loadProjects(lang = 'es') {
	try {
		const projects = [];

		for (const folder of await listProjectSlugs()) {
			try {
				const projectPath = join(PROJECTS_DIR, folder);
				const { metadata } = await readLocalizedMarkdown(projectPath, 'index.md', lang, {
					withBody: false
				});

				projects.push({
					slug: folder,
					...metadata,
					thumbnailSrc: basePath + '/content/projects/' + folder + '/thumbnail.jpg',
					hasWebP: existsSync(join(projectPath, 'thumbnail.webp'))
				});
			} catch (err) {
				console.warn('Error loading project ' + folder + ':', err);
			}
		}

		projects.sort((a, b) => new Date(b.date) - new Date(a.date));
		return projects;
	} catch (error) {
		console.error('Error loading projects:', error);
		return [];
	}
}
