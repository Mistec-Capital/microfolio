<script>
	import { base } from '$app/paths';
	import SectionHead from './SectionHead.svelte';
	import AkProjectCard from '$lib/components/AkProjectCard.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import { useI18n } from '$lib/i18n/current.svelte.js';

	const i18n = useI18n();
	let m = $derived(i18n.m.proyectos);

	let { projects, total } = $props();
</script>

<SectionHead id="proyectos" n="02" label={m.label}>
	{#snippet title()}
		{m.title[0]}<span class="accent">{m.title[1]}</span>{m.title[2]}
	{/snippet}
	{#snippet lead()}
		{m.lead}
	{/snippet}

	<div class="grid-rule grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
		{#each projects as project (project.slug)}
			<AkProjectCard {project} class="reveal" />
		{/each}
	</div>

	<p class="reveal mt-s3">
		<a class="btn-text" href="{base}{i18n.href('/projects')}">
			{m.seeAll(total)}
			<Icon name="arrow-right" size={20} />
		</a>
	</p>
</SectionHead>
