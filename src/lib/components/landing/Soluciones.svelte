<script>
	import SectionHead from './SectionHead.svelte';
	import { useI18n } from '$lib/i18n/current.svelte.js';

	const i18n = useI18n();
	let m = $derived(i18n.m.soluciones);
	let items = $derived(m.items.map(([titulo, texto]) => ({ titulo, texto })));
</script>

<SectionHead id="soluciones" n="01" label={m.label}>
	{#snippet title()}
		{m.title[0]}<span class="accent">{m.title[1]}</span>{m.title[2]}
	{/snippet}
	{#snippet lead()}
		{m.lead}
	{/snippet}

	<ol class="grid-rule grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
		{#each items as s, i (i)}
			<li class="reveal p-s3 flex flex-col">
				<span class="t-nota tnum">{String(i + 1).padStart(2, '0')}</span>
				<h3 class="t-cuerpo mt-s2 font-medium">{s.titulo}</h3>
				<p class="t-nota mt-s1">{s.texto}</p>
			</li>
		{/each}
	</ol>
</SectionHead>
