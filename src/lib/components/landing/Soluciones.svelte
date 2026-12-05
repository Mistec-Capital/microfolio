<script>
	import SectionHead from './SectionHead.svelte';

	// Una línea por solución; el texto completo del manual está en /about.
	const SOLUCIONES = [
		{
			titulo: 'Desarrollo de Software a Medida',
			texto: 'Aplicaciones adaptadas a procesos específicos.'
		},
		{
			titulo: 'Productos Digitales',
			texto: 'Plataformas reutilizables, preparadas para crecer junto a las organizaciones.'
		},
		{
			titulo: 'Aplicaciones Web y Mobile',
			texto: 'Aplicaciones multiplataforma centradas en la experiencia de usuario.'
		},
		{
			titulo: 'Inteligencia Artificial',
			texto:
				'Automatizar procesos y optimizar decisiones mediante el análisis inteligente de la información.'
		},
		{
			titulo: 'Automatización de Procesos',
			texto: 'Soluciones que reducen tareas repetitivas y mejoran la eficiencia operativa.'
		},
		{
			titulo: 'Integraciones Tecnológicas',
			texto:
				'Intercambio seguro y eficiente de información entre plataformas, servicios y aplicaciones.'
		},
		{
			titulo: 'Arquitectura e Infraestructura',
			texto: 'Arquitecturas escalables y servicios cloud preparados para el crecimiento.'
		},
		{
			titulo: 'Experiencia de Usuario (UX/UI)',
			texto: 'Experiencias digitales simples e intuitivas.'
		},
		{
			titulo: 'Consultoría Tecnológica',
			texto: 'Acompañamiento estratégico en procesos de transformación digital.'
		}
	];
</script>

<SectionHead id="soluciones" n="01" label="Soluciones">
	{#snippet title()}
		Un mismo <span class="accent">ecosistema</span>. Servicios, productos y capacidades.
	{/snippet}
	{#snippet lead()}
		Un conjunto de capacidades que pueden implementarse de manera independiente o integrada según
		las necesidades de cada organización.
	{/snippet}

	<ol class="grid-rule grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
		{#each SOLUCIONES as s, i (s.titulo)}
			<li class="reveal p-s3 flex flex-col">
				<span class="t-nota tnum">{String(i + 1).padStart(2, '0')}</span>
				<h3 class="t-cuerpo mt-s2 font-medium">{s.titulo}</h3>
				<p class="t-nota mt-s1">{s.texto}</p>
			</li>
		{/each}
	</ol>
</SectionHead>
