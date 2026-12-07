<script>
	import { page } from '$app/stores';
	import { base } from '$app/paths';
	import { siteConfig } from '$lib/config.js';
	import { isHomeRoute, isActiveNav } from '$lib/nav.js';
	import { LOCALES, LOCALE_NAMES, localizePath, pathFromRoute } from '$lib/i18n/index.js';
	import { useI18n } from '$lib/i18n/current.svelte.js';

	const i18n = useI18n();
	let m = $derived(i18n.m);

	let routeId = $derived($page.route.id);
	// La misma página en los otros idiomas (en la 404 no hay ruta: se va al inicio).
	let currentPath = $derived(pathFromRoute(routeId, $page.params) ?? '/');
	let isHome = $derived(isHomeRoute(routeId));
	let navItems = $derived(isHome ? siteConfig.landingNav : siteConfig.navigation);

	let open = $state(false);
	let scrolled = $state(false);

	$effect(() => {
		const onScroll = () => (scrolled = window.scrollY > 8);
		window.addEventListener('scroll', onScroll, { passive: true });
		onScroll();
		return () => window.removeEventListener('scroll', onScroll);
	});

	// Menú móvil a pantalla completa: mientras está abierto la página no scrollea.
	// Se cierra con Escape y al pasar al ancho de escritorio.
	$effect(() => {
		if (!open) return;
		const root = document.documentElement;
		const desktop = window.matchMedia('(min-width: 1024px)');
		const close = () => (open = false);
		const onKey = (e) => e.key === 'Escape' && close();
		root.style.overflow = 'hidden';
		window.addEventListener('keydown', onKey);
		desktop.addEventListener('change', close);
		return () => {
			root.style.overflow = '';
			window.removeEventListener('keydown', onKey);
			desktop.removeEventListener('change', close);
		};
	});

	function hrefOf(item) {
		return item.href.startsWith('#') ? item.href : `${base}${i18n.href(item.href)}`;
	}

	function labelOf(item) {
		return (isHome ? m.landingNav : m.nav)[item.key] ?? item.name;
	}

	function langHref(lang) {
		return `${base}${localizePath(currentPath, lang)}`;
	}

	function isActive(item) {
		return !isHome && isActiveNav(routeId, item.href);
	}
</script>

<!-- Selector de idioma: la misma página en ES · EN · IT. -->
{#snippet idiomas()}
	<ul class="gap-s2 flex items-center" aria-label={m.header.language}>
		{#each LOCALES as lang (lang)}
			<li>
				<a
					href={langHref(lang)}
					hreflang={lang}
					{lang}
					class="link t-ui uppercase {i18n.lang === lang ? 'link-active' : ''}"
					aria-current={i18n.lang === lang ? 'true' : undefined}
					title={LOCALE_NAMES[lang]}
					data-sveltekit-noscroll
					onclick={() => (open = false)}
				>
					{lang}
				</a>
			</li>
		{/each}
	</ul>
{/snippet}

<!-- La marca aparece una vez, arriba a la izquierda. Fondo plano; al hacer scroll
     solo cambia un recurso: aparece la regla inferior. -->
<header
	class="bg-ink fixed inset-x-0 top-0 z-50 border-b {scrolled || open
		? 'border-rule'
		: 'border-transparent'}"
	style="transition: border-color var(--d-breve) var(--ease)"
>
	<div class="container-brand flex h-16 items-center justify-between">
		<a href="{base}{i18n.href('/')}" aria-label={m.header.homeAria} class="flex items-center">
			<img
				src="{base}/brand/mistec-horizontal-bone.png"
				alt="MisTec"
				width="112"
				height="40"
				class="h-auto w-[112px]"
			/>
		</a>

		<div class="gap-s4 hidden items-center lg:flex">
			<nav class="gap-s3 flex items-center" aria-label={m.header.mainNav}>
				{#each navItems as item (item.href)}
					<a
						href={hrefOf(item)}
						class="link t-ui {isActive(item) ? 'link-active' : ''}"
						aria-current={isActive(item) ? 'page' : undefined}
					>
						{labelOf(item)}
					</a>
				{/each}
			</nav>
			{@render idiomas()}
		</div>

		<!-- Las tres líneas del ícono `menu` giran hasta formar el `close`:
		     mismo trazo y misma caja de 24 que Icon.svelte. -->
		<button
			type="button"
			class="menu-toggle text-bone -mr-2 cursor-pointer p-2 lg:hidden"
			class:abierto={open}
			onclick={() => (open = !open)}
			aria-label={open ? m.header.closeMenu : m.header.openMenu}
			aria-expanded={open}
			aria-controls="menu-movil"
		>
			<svg
				width="24"
				height="24"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="butt"
				aria-hidden="true"
			>
				<path d="M3 6h18" />
				<path d="M3 12h18" />
				<path d="M3 18h18" />
			</svg>
		</button>
	</div>

	{#if open}
		<nav
			id="menu-movil"
			class="menu-panel border-rule bg-ink h-[calc(100dvh-4rem)] overflow-y-auto border-t lg:hidden"
			aria-label={m.header.mainNav}
		>
			<ul class="container-brand list-rule py-s2">
				{#each navItems as item, i (item.href)}
					<li class="reveal visible reveal-{Math.min(i + 1, 6)}">
						<a href={hrefOf(item)} class="t-bajada text-bone block" onclick={() => (open = false)}>
							{labelOf(item)}
						</a>
					</li>
				{/each}
			</ul>
			<div class="container-brand py-s3">
				{@render idiomas()}
			</div>
		</nav>
	{/if}
</header>

<style>
	/* Dentro del SVG el origen se mide en unidades del viewBox (24). Cada línea
	   primero viaja al centro y después gira sobre él. */
	.menu-toggle path {
		transform-origin: 12px 12px;
		transition:
			transform var(--d-media) var(--ease),
			opacity var(--d-breve) var(--ease);
	}
	.menu-toggle.abierto path:nth-child(1) {
		transform: rotate(45deg) translateY(6px) scaleX(1.1);
	}
	.menu-toggle.abierto path:nth-child(2) {
		opacity: 0;
	}
	.menu-toggle.abierto path:nth-child(3) {
		transform: rotate(-45deg) translateY(-6px) scaleX(1.1);
	}
	.menu-panel {
		animation: menu-aparece var(--d-media) var(--ease) both;
	}
	@keyframes menu-aparece {
		from {
			opacity: 0;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.menu-toggle path {
			transition: none;
		}
		.menu-panel {
			animation: none;
		}
	}
</style>
