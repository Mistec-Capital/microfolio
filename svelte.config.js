import adapter from '@sveltejs/adapter-static';
import { readdir } from 'fs/promises';
import { join } from 'path';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

async function createConfig() {
	// Cada página en español (raíz) y en los idiomas con prefijo (src/lib/i18n).
	const LANG_PREFIXES = ['', '/en', '/it'];
	const pages = ['/', '/projects', '/list', '/map', '/about'];
	const entries = ['/sitemap.xml'];

	try {
		const projectsPath = join(process.cwd(), 'content/projects');
		const projectFolders = await readdir(projectsPath);

		for (const folder of projectFolders) {
			if (folder.startsWith('.') || folder.endsWith('.zip')) continue;
			pages.push(`/projects/${folder}`);
		}

		for (const prefix of LANG_PREFIXES) {
			for (const page of pages) entries.push(prefix + (page === '/' && prefix ? '' : page));
		}

		console.log(`Generated ${entries.length} prerender entries`);
	} catch (error) {
		console.error('Error generating entries:', error);
	}

	/** @type {import('@sveltejs/kit').Config} */
	return {
		kit: {
			adapter: adapter({
				pages: 'build',
				assets: 'build',
				// 404.html: GitHub Pages lo sirve ante cualquier ruta inexistente y
				// renderiza src/routes/+error.svelte.
				fallback: '404.html',
				precompress: false,
				strict: true
			}),
			paths: {
				base:
					process.env.CUSTOM_DOMAIN === 'true'
						? ''
						: process.env.NODE_ENV === 'production'
							? '/microfolio'
							: ''
			},
			prerender: {
				handleHttpError: 'warn',
				handleMissingId: 'warn',
				entries
			}
		}
	};
}

export default await createConfig();
