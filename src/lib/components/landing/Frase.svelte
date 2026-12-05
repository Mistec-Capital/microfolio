<script>
	import { wordReveal } from '$lib/actions/wordReveal.js';

	// Literal del Manual Institucional (cierre de "Quiénes somos").
	const FRASE =
		'Más que desarrollar software, MisTec construye soluciones tecnológicas que permiten mejorar procesos, optimizar recursos y generar nuevas oportunidades de crecimiento.';
	const palabras = FRASE.split(' ');
</script>

<!-- Un momento de lectura entre 01 Soluciones y 02 Proyectos: sin número, sin acento. La frase se
     enciende palabra por palabra con el scroll (acción wordReveal). -->
<section class="section" aria-label="Qué hace MisTec">
	<div class="container-brand grid-12">
		<p class="t-titulo frase col-span-12 lg:col-span-10" use:wordReveal>
			{#each palabras as palabra, i (i)}<span class="frase-palabra" data-palabra>{palabra}</span
				>{i < palabras.length - 1 ? ' ' : ''}{/each}
		</p>
	</div>
</section>
