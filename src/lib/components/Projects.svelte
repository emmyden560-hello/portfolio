<script lang="ts">
	import { projects } from '$lib/data/projects';
	import ProjectCard from './ProjectCard.svelte';
</script>

<section id="projects" class="py-20 px-6">
	<div class="max-w-6xl mx-auto">
		<div class="mb-12">
			<h2 class="text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">Featured Projects</h2>
			<p class="text-lg text-slate-600 dark:text-slate-400">A showcase of recent work demonstrating expertise in modern web development.</p>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
			{#each projects as project, index (project.id)}
				<ProjectCard {project} {index} />
			{/each}
		</div>
	</div>
</section>

<style>
	section {
		background: linear-gradient(to bottom, 
			transparent, 
			rgba(139, 92, 246, 0.03) 50%, 
			transparent);
	}
</style>
