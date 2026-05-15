<script lang="ts">
	import { onMount } from 'svelte';
	import { Send, MapPin, Mail, Phone } from 'lucide-svelte';
	import { browser } from '$app/environment';
	import gsap from 'gsap';
	import ScrollTrigger from 'gsap/ScrollTrigger';

	let sectionRef: HTMLElement;
	let formStatus = $state<'idle' | 'submitting' | 'success'>('idle');

	function handleSubmit(e: Event) {
		e.preventDefault();
		formStatus = 'submitting';
		// Simulate network request
		setTimeout(() => {
			formStatus = 'success';
			(e.target as HTMLFormElement).reset();
			setTimeout(() => formStatus = 'idle', 3000);
		}, 1500);
	}

	onMount(() => {
		if (browser) {
			gsap.registerPlugin(ScrollTrigger);
			
			gsap.fromTo(
				sectionRef.querySelectorAll('.animate-up'),
				{ y: 50, opacity: 0 },
				{
					y: 0,
					opacity: 1,
					duration: 0.8,
					stagger: 0.2,
					ease: 'power3.out',
					scrollTrigger: {
						trigger: sectionRef,
						start: 'top 75%',
					}
				}
			);
		}
	});
</script>

<section id="contact" bind:this={sectionRef} class="py-24 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 relative overflow-hidden">
	<!-- Decorative blob -->
	<div class="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none"></div>

	<div class="max-w-6xl mx-auto px-6 relative z-10">
		<div class="text-center mb-16 animate-up">
			<h2 class="text-4xl md:text-5xl font-bold text-purple-500 font-bold mb-4 tracking-tight">Let's Connect</h2>
			<p class="text-slate-700 dark:text-slate-300 text-lg max-w-xl mx-auto">Have a project in mind or want to discuss opportunities? I'd love to hear from you.</p>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
			
			<!-- Contact Info -->
			<div class="space-y-8 animate-up">
				<h3 class="text-2xl font-bold text-slate-900 dark:text-slate-100 font-bold mb-6">Contact Information</h3>
				
				<div class="flex items-start gap-4">
					<div class="p-3 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg text-purple-500">
						<Mail size={24} />
					</div>
					<div>
						<h4 class="text-slate-900 dark:text-slate-100 font-bold font-semibold mb-1">Email</h4>
						<a href="mailto:hello@example.com" class="text-slate-600 dark:text-slate-400 hover:text-purple-500 dark:hover:text-purple-400 transition-colors">emmanueldenis560@example.com</a>
					</div>
				</div>

				<div class="flex items-start gap-4">
					<div class="p-3 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg text-purple-500">
						<Phone size={24} />
					</div>
					<div>
						<h4 class="text-slate-900 dark:text-slate-100 font-bold font-semibold mb-1">Phone</h4>
						<a href="tel:+1234567890" class="text-slate-600 dark:text-slate-400 hover:text-purple-500 dark:hover:text-purple-400 transition-colors">+234 903 3093 970</a>
					</div>
				</div>

				<div class="flex items-start gap-4">
					<div class="p-3 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg text-purple-500">
						<MapPin size={24} />
					</div>
					<div>
						<h4 class="text-slate-900 dark:text-slate-100 font-bold font-semibold mb-1">Location</h4>
						<p class="text-slate-600 dark:text-slate-400">NIgeria<br/>Available Remote Worldwide</p>
					</div>
				</div>
			</div>

			<!-- Contact Form -->
			<div class="animate-up">
				<form onsubmit={handleSubmit} class="space-y-6 bg-white dark:bg-slate-950 p-8 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xl">
					<div class="space-y-2">
						<label for="name" class="text-sm font-medium text-slate-900 dark:text-slate-100 font-bold">Name</label>
						<input 
							type="text" 
							id="name" 
							required 
							class="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-bold rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors placeholder:text-slate-500 dark:placeholder:text-slate-400"
							placeholder="John Doe"
						/>
					</div>

					<div class="space-y-2">
						<label for="email" class="text-sm font-medium text-slate-900 dark:text-slate-100 font-bold">Email</label>
						<input 
							type="email" 
							id="email" 
							required 
							class="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-bold rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors placeholder:text-slate-500 dark:placeholder:text-slate-400"
							placeholder="john@example.com"
						/>
					</div>

					<div class="space-y-2">
						<label for="message" class="text-sm font-medium text-slate-900 dark:text-slate-100 font-bold">Message</label>
						<textarea 
							id="message" 
							required 
							rows="4" 
							class="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-bold rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors placeholder:text-slate-500 dark:placeholder:text-slate-400 resize-none"
							placeholder="How can I help you?"
						></textarea>
					</div>

					<button 
						type="submit" 
						disabled={formStatus === 'submitting'}
						class="w-full bg-purple-500 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 hover:bg-purple-600 dark:hover:bg-purple-400 dark:text-slate-900 transition-colors disabled:opacity-70 disabled:cursor-not-allowed group"
					>
						{#if formStatus === 'submitting'}
							<span class="animate-spin border-2 border-bg border-t-transparent rounded-full w-5 h-5"></span>
							Sending...
						{:else if formStatus === 'success'}
							Message Sent!
						{:else}
							Send Message
							<Send size={18} class="group-hover:translate-x-1 transition-transform" />
						{/if}
					</button>
				</form>
			</div>
		</div>
	</div>
</section>
