<script>
	import SectionHead from './SectionHead.svelte';
	import Icon from '$lib/components/Icon.svelte';

	// Una frase por paso; el texto completo del manual está en /about.
	const PASOS = [
		{
			titulo: 'Descubrimiento',
			texto: 'Comprender el contexto, identificar necesidades y definir los objetivos del proyecto.'
		},
		{
			titulo: 'Estrategia',
			texto: 'Definir el alcance, priorizar objetivos y establecer una hoja de ruta.'
		},
		{ titulo: 'Diseño', texto: 'Diseñar la experiencia de usuario y la arquitectura funcional.' },
		{
			titulo: 'Desarrollo',
			texto:
				'Construir la solución con procesos orientados a la calidad, la seguridad y la escalabilidad.'
		},
		{
			titulo: 'Implementación',
			texto:
				'Desplegar la solución, capacitar a los equipos y acompañar la puesta en funcionamiento.'
		},
		{
			titulo: 'Evolución Continua',
			texto: 'Mantenimiento, mejoras, optimización del rendimiento y nuevas funcionalidades.'
		}
	];
</script>

<SectionHead id="metodo" n="03" label="Cómo trabajamos">
	{#snippet title()}
		Un proceso <span class="accent">continuo</span>.
	{/snippet}
	{#snippet lead()}
		Todos los proyectos siguen una metodología estructurada que permite comprender el problema,
		diseñar la solución adecuada y acompañar su evolución en el tiempo.
	{/snippet}

	<ol class="grid grid-cols-1 xl:grid-cols-6">
		{#each PASOS as paso, i (paso.titulo)}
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
