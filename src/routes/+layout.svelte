<script>
	import '../app.css';
	import { page } from '$app/stores';
	import { afterNavigate } from '$app/navigation';
	import AkHeader from '$lib/components/AkHeader.svelte';
	import AkFooter from '$lib/components/AkFooter.svelte';
	import { isHomeRoute } from '$lib/nav.js';
	import { useI18n } from '$lib/i18n/current.svelte.js';

	const i18n = useI18n();

	// hooks.server.js pone <html lang> en el HTML prerenderizado; al navegar sin
	// recargar (p. ej. con el selector de idioma) se actualiza acá.
	$effect(() => {
		document.documentElement.lang = i18n.lang;
	});

	let { children } = $props();

	// La landing compone sus propias secciones a sangre; el resto usa el contenedor.
	let isHome = $derived(isHomeRoute($page.route.id));

	// Al llegar a un ancla desde otra página, SvelteKit termina con un scrollTo a la
	// coordenada exacta del elemento (reset_focus), que ignora scroll-padding-top y
	// deja el borde de la sección bajo el header. Se repite el scrollIntoView después.
	afterNavigate(({ to, type }) => {
		const id = to?.url.hash && decodeURIComponent(to.url.hash.slice(1));
		if (!id || (type !== 'link' && type !== 'goto')) return;
		setTimeout(() => document.getElementById(id)?.scrollIntoView(), 0);
	});
</script>

<a class="skip-link" href="#contenido">{i18n.m.skip}</a>

<AkHeader />

<main id="contenido" class="bg-ink">
	{#if isHome}
		{@render children()}
	{:else}
		<div class="container-brand pb-s5 pt-[calc(64px_+_var(--s-4))]">
			{@render children()}
		</div>
	{/if}
</main>

<AkFooter />
