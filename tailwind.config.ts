import type { Config } from 'tailwindcss';

export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	darkMode: 'class',
	theme: {
		extend: {
			colors: {
				primary: '#a855f7',
				'primary-foreground': '#ffffff',
				foreground: '#1e293b',
				background: '#ffffff',
				card: '#f1f5f9',
				border: '#e2e8f0'
			},
			animation: {
				float: 'float 6s ease-in-out infinite'
			},
			keyframes: {
				float: {
					'0%, 100%': { transform: 'translateY(0px)' },
					'50%': { transform: 'translateY(30px)' }
				}
			}
		}
	}
} satisfies Config;
