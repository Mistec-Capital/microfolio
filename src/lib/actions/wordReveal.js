/**
 * Acción Svelte: enciende las palabras de una frase de a una, en orden de
 * lectura, a medida que el bloque cruza la pantalla. Cada `[data-palabra]`
 * recibe `.activa` una sola vez (no se apaga al volver hacia arriba).
 *
 * El nodo recibe `.armada` recién acá: sin JS, o con prefers-reduced-motion,
 * la frase queda entera y a pleno color. El scroll se escucha solo mientras
 * el bloque está cerca del viewport y pasa por requestAnimationFrame.
 */
export function wordReveal(node) {
	if (typeof window === 'undefined') return;

	const words = [...node.querySelectorAll('[data-palabra]')];
	const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
	if (!words.length || reduce || !('IntersectionObserver' in window)) return;

	node.classList.add('armada');

	let shown = 0;
	let frame = 0;
	let listening = false;

	// La primera palabra se enciende cuando el borde superior cruza el 85 % del
	// alto de pantalla; la última, cuando el inferior llega al 55 %.
	function update() {
		frame = 0;
		const rect = node.getBoundingClientRect();
		const vh = window.innerHeight;
		const progress = (vh * 0.85 - rect.top) / (rect.height + vh * 0.3);
		const target = Math.max(0, Math.min(words.length, Math.ceil(progress * words.length)));
		while (shown < target) words[shown++].classList.add('activa');
		if (shown === words.length) stop();
	}

	function onScroll() {
		if (!frame) frame = window.requestAnimationFrame(update);
	}

	function listen(on) {
		if (on === listening) return;
		listening = on;
		if (on) {
			window.addEventListener('scroll', onScroll, { passive: true });
			window.addEventListener('resize', onScroll, { passive: true });
			onScroll();
		} else {
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
		}
	}

	const observer = new IntersectionObserver((entries) => listen(entries[0].isIntersecting), {
		rootMargin: '20% 0px 20% 0px'
	});
	observer.observe(node);

	function stop() {
		observer.disconnect();
		listen(false);
		if (frame) window.cancelAnimationFrame(frame);
		frame = 0;
	}

	return { destroy: stop };
}
