<script lang="ts">
	import './layout.css';
	import { onMount } from 'svelte';
	import { theme } from '$lib/stores/theme';
	import { browser } from '$app/environment';
	import gsap from 'gsap';
	import ScrollTrigger from 'gsap/ScrollTrigger';
    import CommandPalette from '$lib/components/CommandPalette.svelte';
    import Header from '$lib/components/Header.svelte';

	if (browser) {
		gsap.registerPlugin(ScrollTrigger);
	}

	let { children } = $props();

    // The theme is synced with DOM in the store itself when it changes,
    // but we can ensure it's correct on load.
    onMount(() => {
        // Initialization if needed
    });
</script>

<svelte:head>
    <title>Developer Portfolio</title>
</svelte:head>

<div class="relative min-h-screen font-sans bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100">
    <CommandPalette />
    <Header />
    <main>
        {@render children()}
    </main>
</div>
