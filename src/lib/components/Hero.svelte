<script lang="ts">
	import { onMount } from 'svelte';
	import { fade, fly } from 'svelte/transition';
	import { ArrowRight, Download, Code2, Briefcase, MessageCircle } from 'lucide-svelte';

	let visible = $state(false);

	onMount(() => {
		visible = true;
	});
</script>

<section id="home" class="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
	<!-- Animated Background Elements -->
	<div class="absolute inset-0 overflow-hidden pointer-events-none">
		<div class="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px] mix-blend-screen opacity-50 animate-float"></div>
		<div class="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[120px] mix-blend-screen opacity-40 animate-float" style="animation-delay: 2s;"></div>
	</div>

	<div class="relative max-w-6xl mx-auto px-6 w-full flex flex-col md:flex-row items-center justify-between gap-12">
		<div class="flex-1 text-center md:text-left">
			{#if visible}
				<h1 
					in:fly={{ y: 30, duration: 800, delay: 300 }}
					class="text-5xl md:text-7xl font-bold text-slate-900 dark:text-slate-100 leading-tight mb-6 tracking-tight"
				>
					Crafting <span class="bg-gradient-to-r from-purple-500 to-purple-600 bg-clip-text text-transparent">digital</span><br />
					experiences.
				</h1>

				<p 
					in:fly={{ y: 30, duration: 800, delay: 500 }}
					class="text-lg md:text-xl text-slate-700 dark:text-slate-300 max-w-2xl mx-auto md:mx-0 mb-10 leading-relaxed"
				>
					I'm a frontend engineer specializing in building exceptional, highly interactive websites, applications, and everything in between.
				</p>

				<div 
					in:fly={{ y: 30, duration: 800, delay: 700 }}
					class="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start"
				>
					<a 
						href="#projects" 
						class="flex items-center gap-2 px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg font-semibold hover:bg-purple-600 dark:hover:bg-purple-400 transition-all duration-300 group"
					>
						View My Work
						<ArrowRight size={18} class="group-hover:translate-x-1 transition-transform" />
					</a>
					<a 
						href="src/lib/assets/resume.pdf" 
						target="_blank"
						class="flex items-center gap-2 px-8 py-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-semibold rounded-lg hover:border-purple-500 hover:text-purple-500 dark:hover:text-purple-400 transition-all duration-300 group"
					>
						<Download size={18} class="group-hover:-translate-y-1 transition-transform" />
						Resume
					</a>
				</div>

				<div 
					in:fade={{ duration: 800, delay: 1000 }}
					class="mt-12 flex items-center justify-center md:justify-start gap-6"
				>
					<a href="https://github.com/emmyden560-hello" target="_blank" class="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors" aria-label="GitHub">
						<Code2 size={24} />
					</a>
					<a href="https://www.linkedin.com/in/emmanuel-denis-b669a5397/" target="_blank" class="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors" aria-label="LinkedIn">
						<Briefcase size={24} />
					</a>
					<a href="https://x.com/EMMY104162" target="_blank" class="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors" aria-label="Twitter">
						<MessageCircle size={24} />
					</a>
				</div>
			{/if}
		</div>

		{#if visible}
			<div 
				in:fade={{ duration: 1200, delay: 500 }}
				class="hidden md:flex flex-1 justify-end relative"
			>
				<!-- Abstract shapes / Geometric art -->
				<div class="relative w-80 h-80">
					<div class="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-purple-600/40 rounded-2xl rotate-6 border border-slate-200 dark:border-slate-700/50 backdrop-blur-sm"></div>
					<div class="absolute inset-0 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl -rotate-3 overflow-hidden shadow-2xl transition-transform hover:rotate-0 duration-500 flex items-center justify-center">
						<div class="font-mono text-sm text-slate-600 dark:text-slate-400 p-6 opacity-70">
							&lt;script lang="ts"&gt;<br/>
							&nbsp;&nbsp;import { onMount } from 'svelte';<br/>
							<br/>
							&nbsp;&nbsp;console.log('Hello World!');<br/>
							&lt;/script&gt;
						</div>
					</div>
				</div>
			</div>
		{/if}
	</div>
</section>
