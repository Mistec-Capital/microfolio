import { join } from 'path';
import { error } from '@sveltejs/kit';
import { readLocalizedMarkdown } from '$lib/utils/content.js';
import { langFromParams } from '$lib/i18n/index.js';

export async function load({ params }) {
	try {
		const { metadata, html } = await readLocalizedMarkdown(
			join(process.cwd(), 'content'),
			'about.md',
			langFromParams(params)
		);
		return { page: { ...metadata, content: html } };
	} catch (err) {
		console.error('Error loading about page content:', err);
		throw error(404, 'About page content not found');
	}
}
