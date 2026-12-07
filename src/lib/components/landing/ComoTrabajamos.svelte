<script>
	import SectionHead from './SectionHead.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import { useI18n } from '$lib/i18n/current.svelte.js';

	const i18n = useI18n();
	let m = $derived(i18n.m.metodo);
	let PASOS = $derived(m.pasos.map(([titulo, texto]) => ({ titulo, texto })));
</script>

<SectionHead id="metodo" n="03" label={m.label}>
	{#snippet title()}
		{m.title[0]}<span class="accent">{m.title[1]}</span>{m.title[2]}
	{/snippet}
	{#snippet lead()}
		{m.lead}
	{/snippet}

	<ol class="grid grid-cols-1 xl:grid-cols-6">
		{#each PASOS as paso, i (i)}
			<li
				class="reveal border-rule py-s3 xl:pr-s3 xl:pl-s2 relative border-t xl:border-t-0 xl:border-l {i ===
				PASOS.length - 1
					? 'border-b xl:border-r xl:border-b-0'
					: ''}"
			>
				{#if i > 0}
					<span class="top-s3 bg-ink text-mist absolute -left-2 hidden xl:block" aria-hidden="true">
						<Icon name="chevron-right" size={16} />
					</span>
				{/if}
				<span class="t-nota tnum">{String(i + 1).padStart(2, '0')}</span>
				<h3 class="t-cuerpo mt-s2 font-medium">{paso.titulo}</h3>
				<p class="t-nota mt-s1 max-w-[62ch]">{paso.texto}</p>
			</li>
		{/each}
	</ol>
</SectionHead>
