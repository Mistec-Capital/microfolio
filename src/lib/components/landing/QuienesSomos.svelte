<script>
	// Quiénes somos y la propuesta de valor en una sola sección: el párrafo
	// institucional, los diferenciales y los valores. Texto completo en /about.
	import { useI18n } from '$lib/i18n/current.svelte.js';

	const i18n = useI18n();
	let m = $derived(i18n.m.nosotros);
</script>

<section id="nosotros" class="section">
	<div class="container-brand">
		<p class="t-kicker reveal"><span class="tnum">05</span> · {m.label}</p>

		<div class="grid-12 mt-s2">
			<h2 class="t-titulo reveal reveal-1 col-span-12 lg:col-span-5">
				{m.title[0]}<span class="accent">{m.title[1]}</span>{m.title[2]}
			</h2>

			<div class="mt-s3 col-span-12 lg:col-span-6 lg:col-start-7 lg:mt-0">
				<p class="t-cuerpo reveal reveal-2">{m.p1}</p>
				<p class="t-cuerpo reveal reveal-3 mt-s2">{m.p2}</p>

				<p class="t-kicker reveal mt-s4">{m.diferencialesLabel}</p>
				<ol class="list-rule mt-s2">
					{#each m.diferenciales as texto, i (i)}
						<li class="reveal gap-s2 flex">
							<span class="t-nota tnum w-10 shrink-0">{String(i + 1).padStart(2, '0')}</span>
							<span class="t-cuerpo">{texto}</span>
						</li>
					{/each}
				</ol>

				<p class="t-nota reveal mt-s3">{m.valoresLabel} — {m.valores}</p>
			</div>
		</div>
	</div>
</section>
