# E-Summit 2027

Chronicles of Chance is the E-Cell NIT Hamirpur summit website. It uses
React, Vite, and Three.js. Tested with Node.js 24.

## Local development

On a fresh checkout, install dependencies and start the development server.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Scroll from Home to About to see the
raven fly, or use the About link to move directly to the second scene.

## Editing the site

- `src/Story.jsx` and `src/Story.css` contain the Home and About scenes.
- `src/flight.js` maps scroll position to 48 numbered WebP frames in
  `public/flight/wide` and `public/flight/small`. Keep both sequences in sync.
- `src/hourglass.js` draws the brass hourglass. The page uses an SVG fallback
  without WebGL and shows just the two end frames for reduced motion.
- `src/Programme.jsx` contains the three-day schedule, speakers and sponsors.
  Their image files live under `public/speakers` and `public/sponsors`.
- `src/App.jsx` holds the navigation and footer contact details.

## Project commands

- `npm run lint` checks the source with Oxlint.
- `npm run build` creates the production files in `dist/`.
- `npm run preview` serves the production build locally after you build it.
