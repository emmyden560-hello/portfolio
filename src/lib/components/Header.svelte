<script lang="ts">
	import { theme } from '$lib/stores/theme';
	import { Sun, Moon, Command } from 'lucide-svelte';

	function toggleTheme() {
		$theme = $theme === 'dark' ? 'light' : 'dark';
	}
</script>

<header class="fixed top-0 w-full z-40 backdrop-blur-md bg-white/80 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-700">
	<div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
		<div class="text-xl font-bold text-purple-500 font-bold">
			ED.
		</div>
		
		<nav class="hidden md:flex items-center gap-8 text-sm font-medium">
			<a href="#about" class="hover:text-purple-500 transition-colors">About</a>
			<a href="#projects" class="hover:text-purple-500 transition-colors">Projects</a>
			<a href="#contact" class="hover:text-purple-500 transition-colors">Contact</a>
		</nav>

		<div class="flex items-center gap-4">
			<button 
				class="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-md bg-purple-500 border border-purple-500 text-xs text-white hover:opacity-90 transition-colors"
				onclick={() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }))}
			>
				<Command size={14} />
				<span>Cmd K</span>
			</button>
			
			<button 
				onclick={toggleTheme}
				class="p-2 rounded-full hover:bg-purple-500/20 dark:hover:bg-purple-500/30 transition-colors text-purple-500"
				aria-label="Toggle Theme"
			>
				{#if $theme === 'dark'}
					<Sun size={20} />
				{:else}
					<Moon size={20} />
				{/if}
			</button>
		</div>
	</div>
</header>
