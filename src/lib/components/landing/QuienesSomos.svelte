<script>
	// Quiénes somos y la propuesta de valor en una sola sección: el párrafo
	// institucional, los diferenciales y los valores. Texto completo en /about.
	const DIFERENCIALES = [
		'Ingeniería de software especializada.',
		'Experiencia en proyectos públicos y privados.',
		'Acompañamiento integral durante todo el ciclo de vida del producto.',
		'Soluciones escalables y mantenibles.'
	];

	const VALORES = 'Compromiso · Calidad · Innovación · Colaboración · Transparencia';
</script>

<section id="nosotros" class="section">
	<div class="container-brand">
		<p class="t-kicker reveal"><span class="tnum">05</span> · Quiénes somos</p>

		<div class="grid-12 mt-s2">
			<h2 class="t-titulo reveal reveal-1 col-span-12 lg:col-span-5">
				Ingeniería de software y <span class="accent">soluciones</span> digitales para organizaciones
				públicas y privadas.
			</h2>

			<div class="mt-s3 col-span-12 lg:col-span-6 lg:col-start-7 lg:mt-0">
				<p class="t-cuerpo reveal reveal-2">
					MisTec es una empresa especializada en ingeniería de software y desarrollo de soluciones
					digitales para organizaciones públicas y privadas. Desde sus inicios orientó su
					crecimiento al desarrollo de productos tecnológicos capaces de resolver desafíos reales
					mediante soluciones confiables, escalables y sostenibles.
				</p>
				<p class="t-cuerpo reveal reveal-3 mt-s2">
					No limitamos nuestra participación al desarrollo inicial de un sistema. Cada proyecto es
					una inversión de largo plazo.
				</p>

				<p class="t-kicker reveal mt-s4">Diferenciales</p>
				<ol class="list-rule mt-s2">
					{#each DIFERENCIALES as texto, i (texto)}
						<li class="reveal gap-s2 flex">
							<span class="t-nota tnum w-10 shrink-0">{String(i + 1).padStart(2, '0')}</span>
							<span class="t-cuerpo">{texto}</span>
						</li>
					{/each}
				</ol>

				<p class="t-nota reveal mt-s3">Valores — {VALORES}</p>
			</div>
		</div>
	</div>
</section>
