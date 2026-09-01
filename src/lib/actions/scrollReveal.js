/**
 * Acción Svelte: cuando un descendiente `.reveal` se acerca al viewport
 * recibe `.visible` y dispara el revelado (opacidad + clip sobre su eje).
 * Arranca un 20 % del alto de pantalla antes de entrar, para que al
 * scrollear el bloque ya esté apareciendo y no se lea como una carga.
 * Respeta prefers-reduced-motion y tiene un fallback de 3 s.
 */
export function scrollReveal(node) {
	if (typeof window === 'undefined') return;

	const targets = node.querySelectorAll('.reveal');
	const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

	if (reduce || !('IntersectionObserver' in window)) {
		targets.forEach((t) => t.classList.add('visible'));
		return;
	}

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add('visible');
					observer.unobserve(entry.target);
				}
			});
		},
		{ threshold: 0.05, rootMargin: '0px 0px 20% 0px' }
	);

	// Primero todas las lecturas y después todas las escrituras: intercalar
	// getBoundingClientRect con classList.add fuerza un reflow por elemento.
	const inView = [...targets].map((t) => {
		const rect = t.getBoundingClientRect();
		return rect.top < window.innerHeight && rect.bottom > 0;
	});
	targets.forEach((target, i) => {
		if (inView[i]) target.classList.add('visible');
		else observer.observe(target);
	});

	const safety = window.setTimeout(() => {
		targets.forEach((t) => t.classList.add('visible'));
	}, 3000);

	return {
		destroy() {
			observer.disconnect();
			window.clearTimeout(safety);
		}
	};
}
