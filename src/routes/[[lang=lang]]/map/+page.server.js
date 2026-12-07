import { loadProjects } from '$lib/utils/projects.js';
import { langFromParams } from '$lib/i18n/index.js';

export async function load({ params }) {
	return { projects: await loadProjects(langFromParams(params)) };
}
