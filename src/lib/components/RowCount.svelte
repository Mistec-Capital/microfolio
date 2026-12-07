<script>
	import { useI18n } from '$lib/i18n/current.svelte.js';

	const i18n = useI18n();
	let { handler, class: className = '', ...props } = $props();

	let rowCount = $derived(handler.getRowCount());
</script>

<p class="t-nota tnum {className}" {...props}>
	<span class="text-bone">{$rowCount.start}–{$rowCount.end}</span>
	{i18n.m.list.of}
	<span class="text-bone">{$rowCount.total}</span>
</p>
