<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { fade, fly } from 'svelte/transition';
	import { Search, Moon, Sun, Home, Briefcase, Mail, Terminal } from 'lucide-svelte';
	import { theme } from '$lib/stores/theme';

	let isOpen = $state(false);
	let searchQuery = $state('');
	let inputRef = $state<HTMLInputElement | null>(null);

	const commands = [
		{ id: 'home', title: 'Go to Home', icon: Home, action: () => document.getElementById('home')?.scrollIntoView({behavior: 'smooth'}) },
		{ id: 'projects', title: 'Go to Projects', icon: Briefcase, action: () => document.getElementById('projects')?.scrollIntoView({behavior: 'smooth'}) },
		{ id: 'contact', title: 'Go to Contact', icon: Mail, action: () => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'}) },
		{ id: 'theme', title: 'Toggle Theme', icon: Sun, action: () => { $theme = $theme === 'dark' ? 'light' : 'dark'; } },
		{ id: 'terminal', title: 'Start Terminal Mini-Game', icon: Terminal, action: () => alert('Terminal Easter Egg coming soon!') }
	];

	let filteredCommands = $derived(
		commands.filter(c => c.title.toLowerCase().includes(searchQuery.toLowerCase()))
	);

	function handleKeydown(e: KeyboardEvent) {
		if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
			e.preventDefault();
			isOpen = !isOpen;
			if (isOpen) {
				setTimeout(() => inputRef?.focus(), 50);
			}
		}
		if (e.key === 'Escape' && isOpen) {
			isOpen = false;
		}
	}

	function executeCommand(action: () => void) {
		action();
		isOpen = false;
		searchQuery = '';
	}

	onMount(() => {
		window.addEventListener('keydown', handleKeydown);
	});

	onDestroy(() => {
		if (typeof window !== 'undefined') {
			window.removeEventListener('keydown', handleKeydown);
		}
	});
</script>

{#if isOpen}
	<div 
		class="fixed inset-0 z-50 flex items-start justify-center pt-[20vh] px-4"
		in:fade={{ duration: 200 }} 
		out:fade={{ duration: 150 }}
	>
		<!-- svelte-ignore a11y_click_events_have_key_events -->
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<div 
			class="absolute inset-0 bg-black/50 dark:bg-black/80 backdrop-blur-sm" 
			onclick={() => isOpen = false}
		></div>
		
		<div 
			class="relative w-full max-w-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-2xl overflow-hidden flex flex-col"
			in:fly={{ y: 20, duration: 200 }} 
			out:fly={{ y: 10, duration: 150 }}
		>
			<div class="flex items-center px-4 border-b border-slate-200 dark:border-slate-700">
				<Search class="text-slate-500 dark:text-slate-400 w-5 h-5 mr-3" />
				<input 
					bind:this={inputRef}
					bind:value={searchQuery}
					class="w-full py-4 bg-transparent text-slate-900 dark:text-slate-100 font-bold placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none"
					placeholder="Type a command or search..."
				/>
				<span class="text-xs text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 rounded px-1.5 py-0.5">ESC</span>
			</div>
			
			<div class="max-h-[60vh] overflow-y-auto p-2">
				{#if filteredCommands.length === 0}
					<div class="py-12 text-center text-slate-600 dark:text-slate-400">
						No results found for "{searchQuery}"
					</div>
				{:else}
					{#each filteredCommands as cmd (cmd.id)}
						<button 
							class="w-full flex items-center px-4 py-3 text-left rounded-lg hover:bg-purple-500 hover:text-white dark:hover:text-white transition-colors group"
							onclick={() => executeCommand(cmd.action)}
						>
							<div class="p-2 bg-slate-100 dark:bg-slate-800 rounded-md mr-4 group-hover:bg-white dark:group-hover:bg-purple-400 group-hover:text-purple-500 dark:group-hover:text-slate-900 text-slate-600 dark:text-slate-400 transition-colors">
								<cmd.icon size={16} />
							</div>
							<span class="font-medium text-slate-700 dark:text-slate-300 group-hover:text-white dark:group-hover:text-white transition-colors">{cmd.title}</span>
						</button>
					{/each}
				{/if}
			</div>
		</div>
	</div>
{/if}
