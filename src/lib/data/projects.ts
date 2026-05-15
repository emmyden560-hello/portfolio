export type Project = {
	id: string;
	title: string;
	description: string;
	tech: string[];
	demoUrl?: string;
	repoUrl?: string;
	image: string;
	category: string;
};

export const projects: Project[] = [
	{
		id: 'e2ee-app',
		title: 'E2EE App',
		description: 'A full-stack e-commerce platform built with SvelteKit, Stripe integration, and real-time inventory management. Features an animated cart and seamless checkout experience.',
		tech: ['Typescript', 'TailwindCSS', 'WebSocket'],
		demoUrl: 'https://e2ee-app-stage-4.vercel.app',
		repoUrl: 'https://github.com/emmyden560-hello/e2ee-app',
		image: '/src/lib/assets/e2ee-app.png',
		category: 'Full Stack'
	},
	{
		id: 'habit-tracker',
		title: 'Habit Tracker',
		description: 'High-performance analytics dashboard processing thousands of events per second. Features custom SVG charting and persistent state management.',
		tech: ['TypeScript', 'TailwindCSS', 'WebSocket'],
		demoUrl: 'https://pwa-habit-tracker-phi.vercel.app',
		repoUrl: 'https://github.com/emmyden560-hello/pwa-habit-tracker',
		image: '/src/lib/assets/habit-tracker.png',
		category: 'Frontend'
	},
	{
		id: 'stage-2',
		title: 'Invoice app',
		description: 'A comprehensive, accessible component library built for scale. Includes documentation site, Storybook integration, and dark mode support.',
		tech: ['React', 'TailwindCSS'],
		demoUrl: 'https://invoice-app-stage-2.vercel.app',
		repoUrl: 'https://github.com/emmyden560-hello/invoice-app',
		image: '/src/lib/assets/stage-2.png',
		category: 'UI/UX'
	},
	{
		id: 'stage-1',
		title: 'Todo-card',
		description: 'Interactive cryptocurrency tracking application with live price updates, historical charts, and portfolio value calculations.',
		tech: ['HTML', 'CSS', 'Javascript'],
		demoUrl: 'https://stage-0-todo-card.vercel.app',
		repoUrl: 'https://github.com/emmyden560-hello/stage-0-todo-card',
		image: '/src/lib/assets/stage-1.png',
		category: 'Frontend'
	}
];
