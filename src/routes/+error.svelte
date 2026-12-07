<script>
	import { page } from '$app/stores';
	import { base } from '$app/paths';
	import SeoHead from '$lib/components/SeoHead.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import { useI18n } from '$lib/i18n/current.svelte.js';

	const i18n = useI18n();
	let m = $derived(i18n.m.error);

	let notFound = $derived($page.status === 404);
</script>

<SeoHead title={notFound ? m.notFoundTitle : 'Error'} description={m.description} noindex />

<div class="grid-12">
	<p class="t-kicker col-span-12"><span class="tnum">{$page.status}</span> · Error</p>
	<h1 class="t-titulo mt-s2 col-span-12 lg:col-span-8">
		{notFound ? m.notFound : m.failed}
	</h1>
	<p class="t-bajada mt-s2 col-span-12">
		{notFound ? m.notFoundHint : m.failedHint}
	</p>
</div>

<div class="mt-s3 gap-s2 flex flex-wrap items-center">
	<a class="btn" href="{base}{i18n.href('/')}">{m.home}</a>
	<a class="btn-text" href="{base}{i18n.href('/projects')}"
		>{m.projects} <Icon name="arrow-right" size={20} /></a
	>
</div>
