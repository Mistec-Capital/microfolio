<script>
	import { base } from '$app/paths';
	import Icon from '$lib/components/Icon.svelte';
	import { useI18n } from '$lib/i18n/current.svelte.js';

	const i18n = useI18n();
	let m = $derived(i18n.m.hero);

	let { stats } = $props();
</script>

<!-- La entrada: una sola idea. Como la portada de presentación del manual,
     el título ocupa el tercio inferior. Único recurso gráfico del sitio:
     el isotipo seccionado y extendido fuera del borde derecho, a ≤ 14 % de contraste. -->
<section
	id="top"
	class="pb-s4 lg:pb-s5 relative flex min-h-[85vh] flex-col justify-end overflow-hidden pt-16"
>
	<img
		src="{base}/brand/mistec-isotipo-bone.png"
		alt=""
		aria-hidden="true"
		class="pointer-events-none absolute top-1/2 right-[-18%] hidden w-[44vw] max-w-[640px] -translate-y-1/2 opacity-[0.09] lg:block"
	/>

	<div class="container-brand relative">
		<p class="t-kicker reveal">{m.rotulo}</p>

		<div class="grid-12 mt-s2">
			<h1 class="t-titulo reveal reveal-1 col-span-12 lg:col-span-9">
				{m.title[0]}<span class="accent">{m.title[1]}</span>{m.title[2]}
			</h1>
			<p class="t-bajada reveal reveal-2 mt-s2 col-span-12 lg:col-span-7">
				{m.lead}
			</p>
		</div>

		<div class="reveal reveal-3 mt-s3 gap-s2 flex flex-wrap items-center">
			<a class="btn" href="#contacto">{m.cta}</a>
			<a class="btn-text" href="{base}{i18n.href('/projects')}">
				{m.seeProjects}
				<Icon name="arrow-right" size={20} />
			</a>
		</div>

		<!-- La prueba junto a la promesa: conteo real de content/projects. -->
		<p class="t-nota tnum reveal reveal-4 mt-s3">
			{m.stats(stats)}
		</p>
	</div>
</section>
