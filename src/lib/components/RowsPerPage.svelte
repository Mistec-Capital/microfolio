<script>
	import { useI18n } from '$lib/i18n/current.svelte.js';

	const i18n = useI18n();
	let { handler, class: className = '', ...props } = $props();

	let rowsPerPageStore = $derived(handler.getRowsPerPage());
	const options = [12, 24, 48, 96];
</script>

<label class="t-nota gap-s1 flex items-center {className}" {...props}>
	<span>{i18n.m.list.show}</span>
	<select bind:value={$rowsPerPageStore} class="input h-8 w-auto cursor-pointer py-0">
		{#each options as option (option)}
			<option value={option}>{option}</option>
		{/each}
	</select>
	<span>{i18n.m.list.perPage}</span>
</label>
