<script lang="ts">
	import type { Project } from '$lib/data/projects';
	import { Code2, ExternalLink } from 'lucide-svelte';

	let { project, index } = $props<{ project: Project; index: number }>();
</script>

<div class="group relative rounded-xl overflow-hidden bg-card border border-border transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent/10 hover:border-primary/50 flex flex-col h-full">
	
	<!-- Image Container -->
	<div class="relative h-60 w-full overflow-hidden">
		<div class="absolute inset-0 bg-primary/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
		<img 
			src={project.image} 
			alt={project.title} 
			class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
			loading="lazy"
		/>
	</div>

	<!-- Content Container -->
	<div class="p-6 flex flex-col flex-grow">
		<div class="flex items-center justify-between mb-4">
			<span class="px-3 py-1 text-xs font-semibold rounded-full bg-background text-primary border border-primary/20">
				{project.category}
			</span>
			<div class="flex items-center gap-3">
				{#if project.repoUrl}
					<a href={project.repoUrl} target="_blank" rel="noopener noreferrer" class="text-foreground/60 hover:text-foreground transition-colors" aria-label="View Source">
						<Code2 size={20} />
					</a>
				{/if}
				{#if project.demoUrl}
					<a href={project.demoUrl} target="_blank" rel="noopener noreferrer" class="text-foreground/60 hover:text-foreground transition-colors" aria-label="View Live Demo">
						<ExternalLink size={20} />
					</a>
				{/if}
			</div>
		</div>

		<h3 class="text-xl font-bold text-primary font-bold mb-2 group-hover:text-foreground transition-colors">
			{project.title}
		</h3>
		
		<p class="text-foreground/80 text-sm mb-6 flex-grow leading-relaxed">
			{project.description}
		</p>

		<div class="flex flex-wrap gap-2 mt-auto pt-4 border-t border-border">
			{#each project.tech as t}
				<span class="text-xs font-medium text-foreground/60 bg-background px-2 py-1 rounded-md">
					{t}
				</span>
			{/each}
		</div>
	</div>
</div>
