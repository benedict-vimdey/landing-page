## Landing page preview

This project contains a simple landing page built on the Vite + React TypeScript template. The goal was to create a clean, responsive hero and supporting pages with good accessibility and fast load time.

How to run

- Install dependencies: `npm install`
- Start the dev server: `npm run dev`
- Open the URL printed by Vite (usually http://localhost:5173)

What I changed

- Added `src/components/Header.tsx` + `Header.css` — accessible nav and CTA with focus styles.
- Added `src/components/Hero.tsx` + `Hero.css` — hero section with copy, CTA and an SVG illustration and wave.
- Replaced `src/assets/hero.svg` with a higher-fidelity people/team-style SVG (flat illustration) and subtle gradients to match the page style.
- Added `src/landing.css` — background gradients, typographic tokens and card styles.
- Added pages and routing: `/`, `/about`, `/course`, `/pricing`, `/contact` (see Routing below).

Accessibility & polish

- ARIA attributes on nav and hero region; meaningful alt text for images.
- Focus-visible styles and reduced-motion support for animations.

Routing

- I added client-side routing using `react-router-dom` with pages: `/`, `/about`, `/course`, `/pricing`, `/contact`.
- Install the router before running the dev server: `npm install react-router-dom` (or `pnpm add react-router-dom`).

Docker

- Build the production image:

	```bash
	docker build -t landing-page:latest .
	```

- Run the container locally and expose port 80:

	```bash
	docker run -p 5173:80 landing-page:latest
	```

The Dockerfile uses a multi-stage build (Node -> build, then nginx to serve static files) and includes an nginx config that supports SPA fallback so client-side routes work.

Next steps

- Run `npm run dev` and review in a browser. I can tweak fonts, spacing, and animations after that.
 - If you'd like, I can also add image optimization steps, CI build/action, or a small GitHub Action to build and push the Docker image.
 - I also updated the secondary pages (`/about`, `/course`, `/pricing`, `/contact`) to match the Home layout, width and vertical rhythm for consistent design across the site.
