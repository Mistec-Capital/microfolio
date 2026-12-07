/**
 * Textos de la interfaz en los tres idiomas. El contenido de proyectos y
 * páginas está en content/ (index.md, index.en.md, index.it.md).
 *
 * Los títulos con acento se guardan como [antes, palabra acentuada, después]:
 * la palabra del medio lleva <span class="accent">.
 */

const es = {
	skip: 'Saltar al contenido',
	tagline: 'Ingeniería de software y soluciones digitales',
	nav: {
		home: 'Inicio',
		projects: 'Proyectos',
		list: 'Lista',
		map: 'Mapa',
		about: 'Institucional'
	},
	landingNav: {
		soluciones: 'Soluciones',
		proyectos: 'Proyectos',
		metodo: 'Cómo trabajamos',
		alcance: 'Alcance',
		nosotros: 'Nosotros',
		contacto: 'Contacto'
	},
	header: {
		homeAria: 'MisTec — inicio',
		mainNav: 'Principal',
		openMenu: 'Abrir menú',
		closeMenu: 'Cerrar menú',
		language: 'Idioma'
	},
	footer: {
		blurb:
			'Ingeniería de software y soluciones digitales para organizaciones públicas y privadas. Posadas, Misiones, Argentina.',
		index: 'Índice',
		site: 'Sitio',
		contact: 'Contacto',
		since: 'Desde'
	},
	categories: {
		todos: 'Todos',
		saas: 'SaaS',
		'mobile-app': 'App móvil',
		mobile: 'App móvil',
		'e-commerce': 'E-commerce',
		ecommerce: 'E-commerce',
		'gobierno-digital': 'Gobierno digital',
		logistica: 'Logística',
		'recursos-humanos': 'RRHH',
		'gestion-administrativa': 'Administrativo',
		'gestion-deportiva': 'Gestión deportiva',
		'gis-mapas': 'GIS',
		ia: 'IA',
		iot: 'IoT',
		salud: 'Salud',
		'punto de venta': 'Punto de venta',
		movilidad: 'Movilidad',
		juegos: 'Juegos',
		datos: 'Datos',
		_default: 'Proyecto'
	},
	statuses: {
		activo: 'Activo',
		entregado: 'Entregado',
		'en mantenimiento': 'En mantenimiento',
		'en desarrollo': 'En desarrollo'
	},
	inDevelopment: 'En desarrollo',
	filters: {
		searchLabel: 'Buscar proyectos',
		searchPlaceholder: 'Buscar por título, descripción o tag',
		filterAria: 'Filtrar por categoría',
		count: (n) => (n === 1 ? 'proyecto' : 'proyectos')
	},
	hero: {
		rotulo: 'Ingeniería de software y soluciones digitales · Posadas, Misiones',
		title: ['Ingeniería aplicada a ', 'resolver', ' problemas.'],
		lead: 'Diseñamos, desarrollamos e implementamos plataformas tecnológicas para organizaciones públicas y privadas. Soluciones confiables, escalables y sostenibles.',
		cta: 'Hablemos de tu proyecto',
		seeProjects: 'Ver proyectos',
		stats: (s) =>
			`${s.total} proyectos · ${s.countries} países · ${s.government} organismos públicos`
	},
	soluciones: {
		label: 'Soluciones',
		title: ['Un mismo ', 'ecosistema', '. Servicios, productos y capacidades.'],
		lead: 'Un conjunto de capacidades que pueden implementarse de manera independiente o integrada según las necesidades de cada organización.',
		items: [
			['Desarrollo de Software a Medida', 'Aplicaciones adaptadas a procesos específicos.'],
			[
				'Productos Digitales',
				'Plataformas reutilizables, preparadas para crecer junto a las organizaciones.'
			],
			[
				'Aplicaciones Web y Mobile',
				'Aplicaciones multiplataforma centradas en la experiencia de usuario.'
			],
			[
				'Inteligencia Artificial',
				'Automatizar procesos y optimizar decisiones mediante el análisis inteligente de la información.'
			],
			[
				'Automatización de Procesos',
				'Soluciones que reducen tareas repetitivas y mejoran la eficiencia operativa.'
			],
			[
				'Integraciones Tecnológicas',
				'Intercambio seguro y eficiente de información entre plataformas, servicios y aplicaciones.'
			],
			[
				'Arquitectura e Infraestructura',
				'Arquitecturas escalables y servicios cloud preparados para el crecimiento.'
			],
			['Experiencia de Usuario (UX/UI)', 'Experiencias digitales simples e intuitivas.'],
			[
				'Consultoría Tecnológica',
				'Acompañamiento estratégico en procesos de transformación digital.'
			]
		]
	},
	frase: {
		aria: 'Qué hace MisTec',
		text: 'Más que desarrollar software, MisTec construye soluciones tecnológicas que permiten mejorar procesos, optimizar recursos y generar nuevas oportunidades de crecimiento.'
	},
	proyectos: {
		label: 'Proyectos',
		title: ['Proyectos ', 'destacados', '.'],
		lead: 'Una selección de plataformas propias, sistemas para organismos públicos y desarrollos a medida, en producción o en desarrollo activo.',
		seeAll: (n) => `Ver los ${n} proyectos`
	},
	metodo: {
		label: 'Cómo trabajamos',
		title: ['Un proceso ', 'continuo', '.'],
		lead: 'Todos los proyectos siguen una metodología estructurada que permite comprender el problema, diseñar la solución adecuada y acompañar su evolución en el tiempo.',
		pasos: [
			[
				'Descubrimiento',
				'Comprender el contexto, identificar necesidades y definir los objetivos del proyecto.'
			],
			['Estrategia', 'Definir el alcance, priorizar objetivos y establecer una hoja de ruta.'],
			['Diseño', 'Diseñar la experiencia de usuario y la arquitectura funcional.'],
			[
				'Desarrollo',
				'Construir la solución con procesos orientados a la calidad, la seguridad y la escalabilidad.'
			],
			[
				'Implementación',
				'Desplegar la solución, capacitar a los equipos y acompañar la puesta en funcionamiento.'
			],
			[
				'Evolución Continua',
				'Mantenimiento, mejoras, optimización del rendimiento y nuevas funcionalidades.'
			]
		]
	},
	alcance: {
		label: 'Alcance',
		title: ['Experiencia ', 'consolidada', ' en organizaciones de distintas características.'],
		cifras: ['proyectos desarrollados', 'países', 'organismos públicos', 'años de trayectoria'],
		sectoresLabel: 'Sectores',
		sectores:
			'Administración Pública · Empresas Privadas · Industria · Comercio · Salud · Educación · Servicios · Organizaciones Sociales',
		aliados: 'Certificaciones y alianzas',
		aliadoDetalle: { 'Certificado Checkout Pro': 'Certificado Checkout Pro', Partner: 'Partner' }
	},
	nosotros: {
		label: 'Quiénes somos',
		title: [
			'Ingeniería de software y ',
			'soluciones',
			' digitales para organizaciones públicas y privadas.'
		],
		p1: 'MisTec es una empresa especializada en ingeniería de software y desarrollo de soluciones digitales para organizaciones públicas y privadas. Desde sus inicios orientó su crecimiento al desarrollo de productos tecnológicos capaces de resolver desafíos reales mediante soluciones confiables, escalables y sostenibles.',
		p2: 'No limitamos nuestra participación al desarrollo inicial de un sistema. Cada proyecto es una inversión de largo plazo.',
		diferencialesLabel: 'Diferenciales',
		diferenciales: [
			'Ingeniería de software especializada.',
			'Experiencia en proyectos públicos y privados.',
			'Acompañamiento integral durante todo el ciclo de vida del producto.',
			'Soluciones escalables y mantenibles.'
		],
		valoresLabel: 'Valores',
		valores: 'Compromiso · Calidad · Innovación · Colaboración · Transparencia'
	},
	contacto: {
		label: 'Contacto',
		title: ['Hablemos de tu ', 'proyecto', '.'],
		lead: 'Contanos qué necesitás y te respondemos.',
		hours: 'Lunes a viernes, 9 a 18 h',
		location: 'Ubicación'
	},
	home: {
		description: (s) =>
			`MisTec diseña, desarrolla e implementa soluciones digitales para organizaciones públicas y privadas. ${s.total} proyectos en ${s.countries} países.`,
		orgDescription:
			'Empresa dedicada al diseño, desarrollo e implementación de soluciones digitales para organizaciones públicas y privadas. Ingeniería de software, productos digitales y consultoría tecnológica.'
	},
	projectsPage: {
		seoTitle: 'Proyectos',
		description: (n, since) =>
			`Índice de los ${n} proyectos desarrollados por MisTec desde ${since}: productos digitales, sistemas para organismos públicos y desarrollos a medida.`,
		rotulo: 'Índice',
		title: ['Todos los ', 'proyectos', '.'],
		lead: (n, since) => `${n} proyectos desde ${since}, filtrables por categoría y búsqueda.`,
		empty: 'No hay proyectos que coincidan con la búsqueda.'
	},
	list: {
		seoTitle: 'Lista de proyectos',
		description: (n) =>
			`Tabla ordenable de los ${n} proyectos de MisTec, con búsqueda por título, descripción y tags.`,
		rotulo: 'Lista',
		title: ['Proyectos en ', 'tabla', '.'],
		lead: 'Ordenable por columna, con búsqueda y paginado.',
		cols: {
			title: 'Título',
			type: 'Tipo',
			location: 'Ubicación',
			date: 'Fecha',
			description: 'Descripción',
			tags: 'Tags',
			view: 'Ver'
		},
		viewAria: (title) => `Ver ${title}`,
		loading: 'Cargando registros…',
		show: 'Mostrar',
		perPage: 'por página',
		of: 'de',
		pagination: 'Paginación',
		prevPage: 'Página anterior',
		nextPage: 'Página siguiente'
	},
	map: {
		seoTitle: 'Mapa de proyectos',
		description: (n) => `Mapa georreferenciado de los ${n} proyectos de MisTec.`,
		rotulo: 'Mapa',
		title: ['Proyectos en el ', 'territorio', '.'],
		lead: 'Cada marcador es un proyecto. Filtrá por categoría o búsqueda.',
		count: (a, b) => `${a} de ${b}`
	},
	project: {
		back: 'Proyectos',
		details: 'Detalles',
		gallery: 'Galería',
		images: (n) => `${n} ${n === 1 ? 'imagen' : 'imágenes'}`,
		enlarge: (name) => `Ampliar ${name}`,
		videos: 'Videos',
		videoUnsupported: 'Tu navegador no reproduce este video.',
		documents: 'Documentos',
		sheet: 'Ficha',
		category: 'Categoría',
		location: 'Ubicación',
		year: 'Año',
		status: 'Estado',
		team: 'Equipo',
		tags: 'Tags',
		seeAll: 'Ver todos los proyectos',
		dialog: 'Imagen ampliada',
		prevImage: 'Imagen anterior',
		nextImage: 'Imagen siguiente',
		close: 'Cerrar'
	},
	about: { rotulo: 'Institucional' },
	error: {
		notFoundTitle: 'Página no encontrada',
		description: 'La página que buscás no está disponible.',
		notFound: 'Esta página no existe.',
		failed: 'No pudimos cargar esta página.',
		notFoundHint: 'La dirección puede haber cambiado o estar mal escrita.',
		failedHint: 'Probá de nuevo en unos minutos.',
		home: 'Volver al inicio',
		projects: 'Ver proyectos'
	}
};

const en = {
	skip: 'Skip to content',
	tagline: 'Software engineering and digital solutions',
	nav: {
		home: 'Home',
		projects: 'Projects',
		list: 'List',
		map: 'Map',
		about: 'Company'
	},
	landingNav: {
		soluciones: 'Solutions',
		proyectos: 'Projects',
		metodo: 'How we work',
		alcance: 'Reach',
		nosotros: 'About us',
		contacto: 'Contact'
	},
	header: {
		homeAria: 'MisTec — home',
		mainNav: 'Main',
		openMenu: 'Open menu',
		closeMenu: 'Close menu',
		language: 'Language'
	},
	footer: {
		blurb:
			'Software engineering and digital solutions for public and private organizations. Posadas, Misiones, Argentina.',
		index: 'Index',
		site: 'Site',
		contact: 'Contact',
		since: 'Since'
	},
	categories: {
		todos: 'All',
		saas: 'SaaS',
		'mobile-app': 'Mobile app',
		mobile: 'Mobile app',
		'e-commerce': 'E-commerce',
		ecommerce: 'E-commerce',
		'gobierno-digital': 'Digital government',
		logistica: 'Logistics',
		'recursos-humanos': 'HR',
		'gestion-administrativa': 'Administration',
		'gestion-deportiva': 'Sports management',
		'gis-mapas': 'GIS',
		ia: 'AI',
		iot: 'IoT',
		salud: 'Health',
		'punto de venta': 'Point of sale',
		movilidad: 'Mobility',
		juegos: 'Games',
		datos: 'Data',
		_default: 'Project'
	},
	statuses: {
		activo: 'Active',
		entregado: 'Delivered',
		'en mantenimiento': 'In maintenance',
		'en desarrollo': 'In development'
	},
	inDevelopment: 'In development',
	filters: {
		searchLabel: 'Search projects',
		searchPlaceholder: 'Search by title, description or tag',
		filterAria: 'Filter by category',
		count: (n) => (n === 1 ? 'project' : 'projects')
	},
	hero: {
		rotulo: 'Software engineering and digital solutions · Posadas, Misiones',
		title: ['Engineering applied to ', 'solving', ' problems.'],
		lead: 'We design, build and implement technology platforms for public and private organizations. Reliable, scalable and sustainable solutions.',
		cta: "Let's talk about your project",
		seeProjects: 'See projects',
		stats: (s) => `${s.total} projects · ${s.countries} countries · ${s.government} public agencies`
	},
	soluciones: {
		label: 'Solutions',
		title: ['One ', 'ecosystem', '. Services, products and capabilities.'],
		lead: 'A set of capabilities that can be implemented independently or together, depending on the needs of each organization.',
		items: [
			['Custom Software Development', 'Applications tailored to specific processes.'],
			['Digital Products', 'Reusable platforms, ready to grow alongside organizations.'],
			['Web and Mobile Applications', 'Cross-platform applications centered on user experience.'],
			[
				'Artificial Intelligence',
				'Automating processes and improving decisions through intelligent analysis of information.'
			],
			[
				'Process Automation',
				'Solutions that reduce repetitive tasks and improve operational efficiency.'
			],
			[
				'Technology Integrations',
				'Secure, efficient exchange of information between platforms, services and applications.'
			],
			[
				'Architecture and Infrastructure',
				'Scalable architectures and cloud services built for growth.'
			],
			['User Experience (UX/UI)', 'Simple, intuitive digital experiences.'],
			['Technology Consulting', 'Strategic guidance through digital transformation processes.']
		]
	},
	frase: {
		aria: 'What MisTec does',
		text: 'More than developing software, MisTec builds technology solutions that improve processes, optimize resources and create new opportunities for growth.'
	},
	proyectos: {
		label: 'Projects',
		title: ['Featured ', 'projects', '.'],
		lead: 'A selection of our own platforms, systems for public agencies and custom developments, in production or in active development.',
		seeAll: (n) => `See all ${n} projects`
	},
	metodo: {
		label: 'How we work',
		title: ['A ', 'continuous', ' process.'],
		lead: 'Every project follows a structured methodology to understand the problem, design the right solution and support its evolution over time.',
		pasos: [
			['Discovery', 'Understand the context, identify needs and define the project goals.'],
			['Strategy', 'Define the scope, prioritize goals and set a roadmap.'],
			['Design', 'Design the user experience and the functional architecture.'],
			[
				'Development',
				'Build the solution with processes focused on quality, security and scalability.'
			],
			['Implementation', 'Deploy the solution, train the teams and support the go-live.'],
			[
				'Continuous Evolution',
				'Maintenance, improvements, performance optimization and new features.'
			]
		]
	},
	alcance: {
		label: 'Reach',
		title: ['', 'Proven', ' experience with organizations of every kind.'],
		cifras: ['projects delivered', 'countries', 'public agencies', 'years in business'],
		sectoresLabel: 'Sectors',
		sectores:
			'Public Administration · Private Companies · Industry · Retail · Health · Education · Services · Social Organizations',
		aliados: 'Certifications and partnerships',
		aliadoDetalle: { 'Certificado Checkout Pro': 'Checkout Pro certified', Partner: 'Partner' }
	},
	nosotros: {
		label: 'About us',
		title: [
			'Software engineering and digital ',
			'solutions',
			' for public and private organizations.'
		],
		p1: 'MisTec is a company specialized in software engineering and the development of digital solutions for public and private organizations. From the start, it has focused its growth on building technology products that solve real challenges through reliable, scalable and sustainable solutions.',
		p2: "Our involvement doesn't end with a system's initial development. Every project is a long-term investment.",
		diferencialesLabel: 'What sets us apart',
		diferenciales: [
			'Specialized software engineering.',
			'Experience in public and private projects.',
			'End-to-end support throughout the whole product life cycle.',
			'Scalable, maintainable solutions.'
		],
		valoresLabel: 'Values',
		valores: 'Commitment · Quality · Innovation · Collaboration · Transparency'
	},
	contacto: {
		label: 'Contact',
		title: ["Let's talk about your ", 'project', '.'],
		lead: "Tell us what you need and we'll get back to you.",
		hours: 'Monday to Friday, 9 am to 6 pm (ART)',
		location: 'Location'
	},
	home: {
		description: (s) =>
			`MisTec designs, builds and implements digital solutions for public and private organizations. ${s.total} projects in ${s.countries} countries.`,
		orgDescription:
			'Company dedicated to the design, development and implementation of digital solutions for public and private organizations. Software engineering, digital products and technology consulting.'
	},
	projectsPage: {
		seoTitle: 'Projects',
		description: (n, since) =>
			`Index of the ${n} projects built by MisTec since ${since}: digital products, systems for public agencies and custom developments.`,
		rotulo: 'Index',
		title: ['All ', 'projects', '.'],
		lead: (n, since) => `${n} projects since ${since}, filterable by category and search.`,
		empty: 'No projects match your search.'
	},
	list: {
		seoTitle: 'Project list',
		description: (n) =>
			`Sortable table of MisTec's ${n} projects, searchable by title, description and tags.`,
		rotulo: 'List',
		title: ['Projects in a ', 'table', '.'],
		lead: 'Sortable by column, with search and pagination.',
		cols: {
			title: 'Title',
			type: 'Type',
			location: 'Location',
			date: 'Date',
			description: 'Description',
			tags: 'Tags',
			view: 'View'
		},
		viewAria: (title) => `View ${title}`,
		loading: 'Loading records…',
		show: 'Show',
		perPage: 'per page',
		of: 'of',
		pagination: 'Pagination',
		prevPage: 'Previous page',
		nextPage: 'Next page'
	},
	map: {
		seoTitle: 'Project map',
		description: (n) => `Map of MisTec's ${n} projects.`,
		rotulo: 'Map',
		title: ['Projects on the ', 'map', '.'],
		lead: 'Each marker is a project. Filter by category or search.',
		count: (a, b) => `${a} of ${b}`
	},
	project: {
		back: 'Projects',
		details: 'Details',
		gallery: 'Gallery',
		images: (n) => `${n} ${n === 1 ? 'image' : 'images'}`,
		enlarge: (name) => `Enlarge ${name}`,
		videos: 'Videos',
		videoUnsupported: "Your browser can't play this video.",
		documents: 'Documents',
		sheet: 'Overview',
		category: 'Category',
		location: 'Location',
		year: 'Year',
		status: 'Status',
		team: 'Team',
		tags: 'Tags',
		seeAll: 'See all projects',
		dialog: 'Enlarged image',
		prevImage: 'Previous image',
		nextImage: 'Next image',
		close: 'Close'
	},
	about: { rotulo: 'Company' },
	error: {
		notFoundTitle: 'Page not found',
		description: "The page you're looking for isn't available.",
		notFound: "This page doesn't exist.",
		failed: "We couldn't load this page.",
		notFoundHint: 'The address may have changed or been mistyped.',
		failedHint: 'Please try again in a few minutes.',
		home: 'Back to home',
		projects: 'See projects'
	}
};

const it = {
	skip: 'Vai al contenuto',
	tagline: 'Ingegneria del software e soluzioni digitali',
	nav: {
		home: 'Home',
		projects: 'Progetti',
		list: 'Elenco',
		map: 'Mappa',
		about: 'Azienda'
	},
	landingNav: {
		soluciones: 'Soluzioni',
		proyectos: 'Progetti',
		metodo: 'Come lavoriamo',
		alcance: 'Portata',
		nosotros: 'Chi siamo',
		contacto: 'Contatti'
	},
	header: {
		homeAria: 'MisTec — home',
		mainNav: 'Principale',
		openMenu: 'Apri menu',
		closeMenu: 'Chiudi menu',
		language: 'Lingua'
	},
	footer: {
		blurb:
			'Ingegneria del software e soluzioni digitali per organizzazioni pubbliche e private. Posadas, Misiones, Argentina.',
		index: 'Indice',
		site: 'Sito',
		contact: 'Contatti',
		since: 'Dal'
	},
	categories: {
		todos: 'Tutti',
		saas: 'SaaS',
		'mobile-app': 'App mobile',
		mobile: 'App mobile',
		'e-commerce': 'E-commerce',
		ecommerce: 'E-commerce',
		'gobierno-digital': 'Pubblica amministrazione digitale',
		logistica: 'Logistica',
		'recursos-humanos': 'Risorse umane',
		'gestion-administrativa': 'Amministrazione',
		'gestion-deportiva': 'Gestione sportiva',
		'gis-mapas': 'GIS',
		ia: 'IA',
		iot: 'IoT',
		salud: 'Sanità',
		'punto de venta': 'Punto vendita',
		movilidad: 'Mobilità',
		juegos: 'Giochi',
		datos: 'Dati',
		_default: 'Progetto'
	},
	statuses: {
		activo: 'Attivo',
		entregado: 'Consegnato',
		'en mantenimiento': 'In manutenzione',
		'en desarrollo': 'In sviluppo'
	},
	inDevelopment: 'In sviluppo',
	filters: {
		searchLabel: 'Cerca progetti',
		searchPlaceholder: 'Cerca per titolo, descrizione o tag',
		filterAria: 'Filtra per categoria',
		count: (n) => (n === 1 ? 'progetto' : 'progetti')
	},
	hero: {
		rotulo: 'Ingegneria del software e soluzioni digitali · Posadas, Misiones',
		title: ["L'ingegneria applicata a ", 'risolvere', ' problemi.'],
		lead: 'Progettiamo, sviluppiamo e implementiamo piattaforme tecnologiche per organizzazioni pubbliche e private. Soluzioni affidabili, scalabili e sostenibili.',
		cta: 'Parliamo del tuo progetto',
		seeProjects: 'Vedi i progetti',
		stats: (s) => `${s.total} progetti · ${s.countries} paesi · ${s.government} enti pubblici`
	},
	soluciones: {
		label: 'Soluzioni',
		title: ['Un unico ', 'ecosistema', '. Servizi, prodotti e competenze.'],
		lead: 'Un insieme di competenze che si possono adottare singolarmente o in modo integrato, secondo le esigenze di ogni organizzazione.',
		items: [
			['Sviluppo Software su Misura', 'Applicazioni adattate a processi specifici.'],
			[
				'Prodotti Digitali',
				'Piattaforme riutilizzabili, pronte a crescere insieme alle organizzazioni.'
			],
			[
				'Applicazioni Web e Mobile',
				"Applicazioni multipiattaforma incentrate sull'esperienza utente."
			],
			[
				'Intelligenza Artificiale',
				"Automatizzare i processi e migliorare le decisioni con l'analisi intelligente delle informazioni."
			],
			[
				'Automazione dei Processi',
				"Soluzioni che riducono le attività ripetitive e migliorano l'efficienza operativa."
			],
			[
				'Integrazioni Tecnologiche',
				'Scambio sicuro ed efficiente di informazioni tra piattaforme, servizi e applicazioni.'
			],
			[
				'Architettura e Infrastruttura',
				'Architetture scalabili e servizi cloud pronti per la crescita.'
			],
			['Esperienza Utente (UX/UI)', 'Esperienze digitali semplici e intuitive.'],
			[
				'Consulenza Tecnologica',
				'Affiancamento strategico nei processi di trasformazione digitale.'
			]
		]
	},
	frase: {
		aria: 'Cosa fa MisTec',
		text: 'Più che sviluppare software, MisTec costruisce soluzioni tecnologiche che permettono di migliorare i processi, ottimizzare le risorse e creare nuove opportunità di crescita.'
	},
	proyectos: {
		label: 'Progetti',
		title: ['Progetti in ', 'evidenza', '.'],
		lead: 'Una selezione di piattaforme proprie, sistemi per enti pubblici e sviluppi su misura, in produzione o in sviluppo attivo.',
		seeAll: (n) => `Vedi tutti i ${n} progetti`
	},
	metodo: {
		label: 'Come lavoriamo',
		title: ['Un processo ', 'continuo', '.'],
		lead: "Ogni progetto segue una metodologia strutturata che permette di comprendere il problema, progettare la soluzione adeguata e accompagnarne l'evoluzione nel tempo.",
		pasos: [
			[
				'Scoperta',
				'Comprendere il contesto, individuare le esigenze e definire gli obiettivi del progetto.'
			],
			['Strategia', "Definire l'ambito, dare priorità agli obiettivi e stabilire una roadmap."],
			['Design', "Progettare l'esperienza utente e l'architettura funzionale."],
			[
				'Sviluppo',
				'Costruire la soluzione con processi orientati alla qualità, alla sicurezza e alla scalabilità.'
			],
			['Implementazione', "Rilasciare la soluzione, formare i team e accompagnare l'avvio."],
			[
				'Evoluzione Continua',
				'Manutenzione, miglioramenti, ottimizzazione delle prestazioni e nuove funzionalità.'
			]
		]
	},
	alcance: {
		label: 'Portata',
		title: ['Esperienza ', 'consolidata', ' con organizzazioni di ogni tipo.'],
		cifras: ['progetti realizzati', 'paesi', 'enti pubblici', 'anni di attività'],
		sectoresLabel: 'Settori',
		sectores:
			'Pubblica Amministrazione · Aziende Private · Industria · Commercio · Sanità · Istruzione · Servizi · Organizzazioni Sociali',
		aliados: 'Certificazioni e partnership',
		aliadoDetalle: { 'Certificado Checkout Pro': 'Certificato Checkout Pro', Partner: 'Partner' }
	},
	nosotros: {
		label: 'Chi siamo',
		title: [
			'Ingegneria del software e ',
			'soluzioni',
			' digitali per organizzazioni pubbliche e private.'
		],
		p1: "MisTec è un'azienda specializzata in ingegneria del software e sviluppo di soluzioni digitali per organizzazioni pubbliche e private. Fin dall'inizio ha orientato la propria crescita verso lo sviluppo di prodotti tecnologici capaci di risolvere sfide reali con soluzioni affidabili, scalabili e sostenibili.",
		p2: 'Il nostro impegno non si ferma allo sviluppo iniziale di un sistema. Ogni progetto è un investimento a lungo termine.',
		diferencialesLabel: 'Cosa ci distingue',
		diferenciales: [
			'Ingegneria del software specializzata.',
			'Esperienza in progetti pubblici e privati.',
			'Affiancamento completo durante tutto il ciclo di vita del prodotto.',
			'Soluzioni scalabili e manutenibili.'
		],
		valoresLabel: 'Valori',
		valores: 'Impegno · Qualità · Innovazione · Collaborazione · Trasparenza'
	},
	contacto: {
		label: 'Contatti',
		title: ['Parliamo del tuo ', 'progetto', '.'],
		lead: 'Raccontaci di cosa hai bisogno e ti risponderemo.',
		hours: 'Dal lunedì al venerdì, dalle 9 alle 18 (ora argentina)',
		location: 'Sede'
	},
	home: {
		description: (s) =>
			`MisTec progetta, sviluppa e implementa soluzioni digitali per organizzazioni pubbliche e private. ${s.total} progetti in ${s.countries} paesi.`,
		orgDescription:
			"Azienda dedicata alla progettazione, allo sviluppo e all'implementazione di soluzioni digitali per organizzazioni pubbliche e private. Ingegneria del software, prodotti digitali e consulenza tecnologica."
	},
	projectsPage: {
		seoTitle: 'Progetti',
		description: (n, since) =>
			`Indice dei ${n} progetti realizzati da MisTec dal ${since}: prodotti digitali, sistemi per enti pubblici e sviluppi su misura.`,
		rotulo: 'Indice',
		title: ['Tutti i ', 'progetti', '.'],
		lead: (n, since) => `${n} progetti dal ${since}, filtrabili per categoria e ricerca.`,
		empty: 'Nessun progetto corrisponde alla ricerca.'
	},
	list: {
		seoTitle: 'Elenco dei progetti',
		description: (n) =>
			`Tabella ordinabile dei ${n} progetti di MisTec, con ricerca per titolo, descrizione e tag.`,
		rotulo: 'Elenco',
		title: ['Progetti in ', 'tabella', '.'],
		lead: 'Ordinabile per colonna, con ricerca e paginazione.',
		cols: {
			title: 'Titolo',
			type: 'Tipo',
			location: 'Luogo',
			date: 'Data',
			description: 'Descrizione',
			tags: 'Tag',
			view: 'Vedi'
		},
		viewAria: (title) => `Vedi ${title}`,
		loading: 'Caricamento…',
		show: 'Mostra',
		perPage: 'per pagina',
		of: 'di',
		pagination: 'Paginazione',
		prevPage: 'Pagina precedente',
		nextPage: 'Pagina successiva'
	},
	map: {
		seoTitle: 'Mappa dei progetti',
		description: (n) => `Mappa dei ${n} progetti di MisTec.`,
		rotulo: 'Mappa',
		title: ['Progetti sul ', 'territorio', '.'],
		lead: 'Ogni segnaposto è un progetto. Filtra per categoria o ricerca.',
		count: (a, b) => `${a} di ${b}`
	},
	project: {
		back: 'Progetti',
		details: 'Dettagli',
		gallery: 'Galleria',
		images: (n) => `${n} ${n === 1 ? 'immagine' : 'immagini'}`,
		enlarge: (name) => `Ingrandisci ${name}`,
		videos: 'Video',
		videoUnsupported: 'Il tuo browser non riproduce questo video.',
		documents: 'Documenti',
		sheet: 'Scheda',
		category: 'Categoria',
		location: 'Luogo',
		year: 'Anno',
		status: 'Stato',
		team: 'Team',
		tags: 'Tag',
		seeAll: 'Vedi tutti i progetti',
		dialog: 'Immagine ingrandita',
		prevImage: 'Immagine precedente',
		nextImage: 'Immagine successiva',
		close: 'Chiudi'
	},
	about: { rotulo: 'Azienda' },
	error: {
		notFoundTitle: 'Pagina non trovata',
		description: 'La pagina che cerchi non è disponibile.',
		notFound: 'Questa pagina non esiste.',
		failed: 'Non siamo riusciti a caricare questa pagina.',
		notFoundHint: "L'indirizzo potrebbe essere cambiato o essere scritto male.",
		failedHint: 'Riprova tra qualche minuto.',
		home: 'Torna alla home',
		projects: 'Vedi i progetti'
	}
};

export const messages = { es, en, it };
