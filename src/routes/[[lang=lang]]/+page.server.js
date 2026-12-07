import { error } from '@sveltejs/kit';
import { loadProjects } from '$lib/utils/projects.js';
import { langFromParams } from '$lib/i18n/index.js';

/**
 * Map the microfolio `type` field onto the editorial-landing `domain`.
 * Matches the taxonomy used by the mistecLand landing (saas, government,
 * ia, ecommerce, iot, sports, logistics, admin, mobile, gis).
 */
function domainFromType(type) {
	switch ((type || '').toLowerCase()) {
		case 'saas':
			return 'saas';
		case 'mobile-app':
		case 'mobile':
			return 'mobile';
		case 'e-commerce':
		case 'ecommerce':
			return 'ecommerce';
		case 'gobierno-digital':
		case 'government':
			return 'government';
		case 'logistica':
		case 'logistics':
			return 'logistics';
		case 'recursos-humanos':
		case 'gestion-administrativa':
		case 'admin':
			return 'admin';
		case 'gestion-deportiva':
		case 'sports':
			return 'sports';
		case 'gis-mapas':
		case 'gis':
			return 'gis';
		case 'ia':
		case 'ai':
			return 'ia';
		case 'iot':
			return 'iot';
		default:
			return 'admin';
	}
}

export async function load({ params }) {
	try {
		const projects = (await loadProjects(langFromParams(params))).map((p) => ({
			...p,
			domain: domainFromType(p.type)
		}));

		const featuredProjects = projects.filter((p) => p.featured === true);

		const stats = {
			total: projects.length,
			featured: featuredProjects.length,
			government: projects.filter((p) => p.domain === 'government').length,
			saas: projects.filter((p) => p.domain === 'saas').length,
			ia: projects.filter((p) => p.domain === 'ia').length,
			// Países contados sobre el español: las traducciones cambian el nombre, no la cantidad.
			countries: new Set(
				(await loadProjects('es'))
					.map((p) => (p.location || '').split(',').pop()?.trim())
					.filter(Boolean)
			).size
		};

		return { projects, featuredProjects, stats };
	} catch (err) {
		console.error('Error loading home page content:', err);
		throw error(404, 'Page content not found');
	}
}
