<script>
	import { page } from '$app/stores';
	import { base } from '$app/paths';
	import SeoHead from '$lib/components/SeoHead.svelte';
	import Icon from '$lib/components/Icon.svelte';

	let notFound = $derived($page.status === 404);
</script>

<SeoHead
	title={notFound ? 'Página no encontrada' : 'Error'}
	description="La página que buscás no está disponible."
	noindex
/>

<div class="grid-12">
	<p class="t-kicker col-span-12"><span class="tnum">{$page.status}</span> · Error</p>
	<h1 class="t-titulo mt-s2 col-span-12 lg:col-span-8">
		{notFound ? 'Esta página no existe.' : 'No pudimos cargar esta página.'}
	</h1>
	<p class="t-bajada mt-s2 col-span-12">
		{notFound
			? 'La dirección puede haber cambiado o estar mal escrita.'
			: 'Probá de nuevo en unos minutos.'}
	</p>
</div>

<div class="mt-s3 gap-s2 flex flex-wrap items-center">
	<a class="btn" href="{base}/">Volver al inicio</a>
	<a class="btn-text" href="{base}/projects">Ver proyectos <Icon name="arrow-right" size={20} /></a>
</div>
