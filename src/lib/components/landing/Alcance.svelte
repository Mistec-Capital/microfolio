<script>
	import { base } from '$app/paths';
	import { siteConfig } from '$lib/config.js';
	import SectionHead from './SectionHead.svelte';
	import { useI18n } from '$lib/i18n/current.svelte.js';

	const i18n = useI18n();
	let m = $derived(i18n.m.alcance);

	let { stats } = $props();

	const anios = new Date().getFullYear() - Number(siteConfig.founded);

	let cifras = $derived(
		[stats.total, stats.countries, stats.government, anios].map((valor, i) => ({
			valor,
			label: m.cifras[i]
		}))
	);

	// Bordes de la fila 2×2 (mobile) / 1×4 (desktop), por índice.
	const CELDA = [
		'',
		'border-l border-rule pl-s2',
		'border-t border-rule lg:border-t-0 lg:border-l lg:pl-s2',
		'border-l border-t border-rule pl-s2 lg:border-t-0'
	];
</script>

<SectionHead id="alcance" n="04" label={m.label}>
	{#snippet title()}
		{m.title[0]}<span class="accent">{m.title[1]}</span>{m.title[2]}
	{/snippet}

	<ul class="border-rule grid grid-cols-2 border-y lg:grid-cols-4">
		{#each cifras as c, i (i)}
			<li class="reveal py-s3 pr-s2 {CELDA[i]}">
				<span class="t-cifra block">{c.valor}</span>
				<span class="t-nota mt-s2 block">{c.label}</span>
			</li>
		{/each}
	</ul>

	<p class="t-nota reveal mt-s3">{m.sectoresLabel} — {m.sectores}</p>

	{#if siteConfig.aliados?.length}
		<p class="t-kicker reveal mt-s4">{m.aliados}</p>
		<ul class="grid-rule mt-s2 grid grid-cols-1 md:grid-cols-3">
			{#each siteConfig.aliados as a (a.nombre)}
				<li class="reveal p-s3 text-mist">
					<span
						class="logo-tercero h-6 w-full"
						style="mask-image: url({base}{a.logo}); -webkit-mask-image: url({base}{a.logo})"
						role="img"
						aria-label={a.nombre}
					></span>
					<span class="t-cuerpo text-bone mt-s3 block font-medium">{a.nombre}</span>
					<span class="t-nota mt-s1 block">{m.aliadoDetalle[a.detalle] ?? a.detalle}</span>
				</li>
			{/each}
		</ul>
	{/if}
</SectionHead>
