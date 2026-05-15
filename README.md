# Interactive Developer Portfolio

A highly interactive, visually impressive developer portfolio built with SvelteKit, showcasing frontend engineering skill, interaction design, and performance optimization.

## Setup Instructions

1. Ensure you have Node.js and `pnpm` installed.
2. Clone the repository and navigate to the project directory.
3. Install dependencies:
   ```bash
   pnpm install
   ```
4. Start the development server:
   ```bash
   npm run dev -- --open
   ```

## Architecture Explanation

This portfolio is built using **SvelteKit** for its superb performance, SSR capabilities, and elegant component composition. 
- **Styling**: **TailwindCSS (v4)** is used alongside CSS variables to support dynamic theming.
- **Components**: The architecture follows a modular approach (`src/lib/components`), separating concerns into `Hero`, `Projects`, `Contact`, `Header`, and `CommandPalette`.
- **State Management**: Svelte's native `$state` runes (Svelte 5) and `writable` stores are used for reactive state, specifically for syncing the theme with `localStorage`.

## Animation Decisions

Animations are central to the immersive experience:
- **GSAP ScrollTrigger**: Used to create scroll-driven, staggered reveals for the `Projects` grid and the `Contact` section. GSAP provides high-performance hardware-accelerated animations that don't cause layout jank.
- **Svelte Native Transitions**: Used for the `CommandPalette` modal (`in:fade`, `out:fly`) and the Hero entrance. Native transitions are extremely lightweight and tie directly into the component lifecycle.
- **Tailwind Utility Animations**: CSS-based pulsing gradients and hover transforms are used for continuous background effects and card interactions to minimize JavaScript overhead.

## Performance Optimization Techniques

- **Asset Loading**: Images use `loading="lazy"` to defer off-screen loading.
- **Bundle Size**: Only essential icons from `lucide-svelte` are imported.
- **Theming Flash Prevention**: An inline script in `app.html` checks `localStorage` before the body parses, preventing the Flash of Unstyled Content (FOUC).
- **Event Listeners**: Global event listeners (like the `Cmd+K` keydown listener) are properly cleaned up in the `onDestroy` hooks to prevent memory leaks.

## Accessibility Considerations

- **Keyboard Navigation**: The Command Palette is fully keyboard accessible, allowing users to navigate sections and toggle the theme without a mouse.
- **Semantic HTML**: Proper use of `<header>`, `<main>`, `<section>`, and `<footer>` tags.
- **Aria Labels**: Interactive elements lacking text content (like the social icons and theme toggle) use `aria-label` for screen readers.
- **Contrast**: The color palette is designed with readability in mind, ensuring sufficient contrast in both light and dark modes.

## Trade-offs Made

- **GSAP vs. Native Svelte Animations**: While Svelte's native transitions are excellent, they lack advanced scroll-linked sequencing capabilities. I chose to import GSAP specifically for the `Projects` stagger effect to achieve a premium "cinematic" feel, trading a slightly larger bundle size for significantly better interaction design.
- **Local Storage vs. Cookies for Theme**: I chose `localStorage` for theme persistence. While cookies can prevent FOUC during SSR, `localStorage` combined with the `<head>` blocking script provides the same FOUC prevention without the need for complex server-side hooks.
