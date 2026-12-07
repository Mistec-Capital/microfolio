<script>
	import Icon from './Icon.svelte';
	import { useI18n } from '$lib/i18n/current.svelte.js';

	const i18n = useI18n();
	let { onclick = () => {}, class: className = '', ariaLabel } = $props();
</script>

<button
	type="button"
	{onclick}
	class="btn btn-square bg-ink {className}"
	aria-label={ariaLabel ?? i18n.m.project.close}
>
	<Icon name="close" size={20} />
</button>
