<script>
	import { page } from '$app/stores';
	import { siteConfig } from '$lib/config.js';
	import {
		LOCALES,
		OG_LOCALES,
		DEFAULT_LOCALE,
		localizePath,
		pathFromRoute
	} from '$lib/i18n/index.js';
	import { useI18n } from '$lib/i18n/current.svelte.js';

	const i18n = useI18n();

	let {
		title,
		description,
		image,
		imageWidth,
		imageHeight,
		type = 'website',
		jsonLd,
		noindex = false
	} = $props();

	const baseUrl = siteConfig.siteUrl.replace(/\/+$/, '');

	let fullTitle = $derived(
		title === siteConfig.title ? siteConfig.title : `${title} — ${siteConfig.title}`
	);
	let canonical = $derived(`${baseUrl}${$page.url.pathname}`.replace(/\/+$/, '') || baseUrl);

	// La misma página en cada idioma, para hreflang (sin ruta, como en la 404, no hay alternativas).
	let routePath = $derived(pathFromRoute($page.route.id, $page.params));
	const absolute = (path) => `${baseUrl}${path}`.replace(/\/+$/, '') || baseUrl;
	let alternates = $derived(
		routePath
			? LOCALES.map((lang) => ({ lang, href: absolute(localizePath(routePath, lang)) }))
			: []
	);

	let usingDefaultImage = $derived(!image);
	let absImage = $derived(
		image
			? image.startsWith('http')
				? image
				: `${baseUrl}${image.startsWith('/') ? '' : '/'}${image}`
			: `${baseUrl}${siteConfig.defaultOgImage}`
	);

	// Default OG image is 1200x630. For custom images, use provided dims or omit.
	let ogWidth = $derived(usingDefaultImage ? 1200 : imageWidth);
	let ogHeight = $derived(usingDefaultImage ? 630 : imageHeight);

	let jsonLdString = $derived(jsonLd ? JSON.stringify(jsonLd).replace(/</g, '\\u003c') : null);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	{#each alternates as alt (alt.lang)}
		<link rel="alternate" hreflang={alt.lang} href={alt.href} />
	{/each}
	{#if alternates.length}
		<link
			rel="alternate"
			hreflang="x-default"
			href={alternates.find((a) => a.lang === DEFAULT_LOCALE).href}
		/>
	{/if}

	{#if noindex}
		<meta name="robots" content="noindex, nofollow" />
	{:else}
		<meta name="robots" content="index, follow" />
	{/if}

	<!-- Open Graph -->
	<meta property="og:type" content={type} />
	<meta property="og:site_name" content={siteConfig.title} />
	<meta property="og:locale" content={OG_LOCALES[i18n.lang]} />
	{#each LOCALES.filter((l) => l !== i18n.lang) as l (l)}
		<meta property="og:locale:alternate" content={OG_LOCALES[l]} />
	{/each}
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={absImage} />
	{#if ogWidth}
		<meta property="og:image:width" content={String(ogWidth)} />
	{/if}
	{#if ogHeight}
		<meta property="og:image:height" content={String(ogHeight)} />
	{/if}
	<meta property="og:image:alt" content={fullTitle} />

	<!-- Twitter Card -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={fullTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={absImage} />

	{#if jsonLdString}
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		{@html '<script type="application/ld+json">' + jsonLdString + '</' + 'script>'}
	{/if}
</svelte:head>
