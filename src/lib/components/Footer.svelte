<script lang="ts">
	import { Code2, MessageCircle, Briefcase } from 'lucide-svelte';
</script>

<footer class="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 py-12">
	<div class="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
		<div class="flex items-center gap-2">
			<div class="text-xl font-bold text-purple-500 font-bold">ED.</div>
			<span class="text-slate-600 dark:text-slate-400 text-sm border-l border-slate-200 dark:border-slate-700 pl-2">&copy; {new Date().getFullYear()} All rights reserved.</span>
		</div>

		<div class="flex items-center gap-6">
			<a href="https://github.com/emmyden560-hello" target="_blank" class="text-slate-600 dark:text-slate-400 hover:text-purple-500 dark:hover:text-purple-400 transition-colors" aria-label="GitHub">
				<Code2 size={20} />
			</a>
			<a href="https://x.com/EMMY104162" target="_blank" class="text-slate-600 dark:text-slate-400 hover:text-purple-500 dark:hover:text-purple-400 transition-colors" aria-label="Twitter">
				<MessageCircle size={20} />
			</a>
			<a href="https://www.linkedin.com/in/emmanuel-denis-b669a5397/" target="_blank" class="text-slate-600 dark:text-slate-400 hover:text-purple-500 dark:hover:text-purple-400 transition-colors" aria-label="LinkedIn">
				<Briefcase size={20} />
			</a>
		</div>
	</div>
</footer>
