<script>
	import { wordReveal } from '$lib/actions/wordReveal.js';
	import { useI18n } from '$lib/i18n/current.svelte.js';

	const i18n = useI18n();
	// Literal del Manual Institucional (cierre de "Quiénes somos").
	let palabras = $derived(i18n.m.frase.text.split(' '));
</script>

<!-- Un momento de lectura entre 01 Soluciones y 02 Proyectos: sin número, sin acento. La frase se
     enciende palabra por palabra con el scroll (acción wordReveal). -->
<section class="section" aria-label={i18n.m.frase.aria}>
	<div class="container-brand grid-12">
		<p class="t-titulo frase col-span-12 lg:col-span-10" use:wordReveal>
			{#each palabras as palabra, i (i)}<span class="frase-palabra" data-palabra>{palabra}</span
				>{i < palabras.length - 1 ? ' ' : ''}{/each}
		</p>
	</div>
</section>
