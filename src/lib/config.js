export const siteConfig = {
	title: 'MisTec',
	tagline: 'Ingeniería de software y soluciones digitales',
	description:
		'MisTec diseña, desarrolla e implementa soluciones digitales para organizaciones públicas y privadas. Ingeniería de software, productos digitales y consultoría tecnológica desde Posadas, Misiones.',
	author: 'MisTec',

	// URL canónica (sitemap, OG, JSON-LD)
	siteUrl: 'https://mistec-capital.com',
	defaultOgImage: '/og-default.jpg',
	locale: 'es_AR',
	founded: '2021',

	socialLinks: {
		github: 'https://github.com/mistec-capital',
		linkedin: 'https://linkedin.com/company/mistec-capital',
		instagram: 'https://instagram.com/mistec.capital'
	},

	contact: {
		email: 'mistec.capital@gmail.com',
		whatsapp: '+54 9 3764 815701',
		location: 'Posadas, Misiones, Argentina'
	},

	// Certificaciones y alianzas (sección 05 · Alcance). Logos monocromos en
	// static/brand/aliados/, se tiñen con el color del texto.
	aliados: [
		{
			nombre: 'Mercado Pago',
			detalle: 'Certificado Checkout Pro',
			logo: '/brand/aliados/mercadopago.svg'
		},
		{ nombre: 'Meta', detalle: 'Partner', logo: '/brand/aliados/meta.svg' },
		{ nombre: 'Hikvision', detalle: 'Partner', logo: '/brand/aliados/hikvision.svg' }
	],

	// Los nombres visibles salen de src/lib/i18n/messages.js por `key`; `name` es el español.
	// Navegación de la landing: anclas a las secciones numeradas del Manual
	// Institucional. `n` es el número de la sección (el footer lo muestra como índice).
	landingNav: [
		{ key: 'soluciones', name: 'Soluciones', href: '#soluciones', n: '01' },
		{ key: 'proyectos', name: 'Proyectos', href: '#proyectos', n: '02' },
		{ key: 'metodo', name: 'Cómo trabajamos', href: '#metodo', n: '03' },
		{ key: 'alcance', name: 'Alcance', href: '#alcance', n: '04' },
		{ key: 'nosotros', name: 'Nosotros', href: '#nosotros', n: '05' },
		{ key: 'contacto', name: 'Contacto', href: '#contacto', n: '06' }
	],

	// Navegación del resto de las páginas. /about se llama "Institucional" (el rótulo
	// de esa página) para que "Nosotros" nombre solo a la sección 01 de la landing.
	navigation: [
		{ key: 'home', name: 'Inicio', href: '/' },
		{ key: 'projects', name: 'Proyectos', href: '/projects' },
		{ key: 'list', name: 'Lista', href: '/list' },
		{ key: 'map', name: 'Mapa', href: '/map' },
		{ key: 'about', name: 'Institucional', href: '/about' }
	]
};
