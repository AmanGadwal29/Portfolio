# Aman Gadwal · Portfolio

Personal portfolio of Aman Gadwal, Full-Stack MERN Developer (Bengaluru).
Built with React 18, Vite, Tailwind CSS and Framer Motion.

## Features

- Animated preloader, aurora background, cursor glow and film-grain texture
- Hero with typewriter roles, parallax portrait and floating tech badges
- Animated stat counters and a tabbed skills explorer
- Filterable project grid (Web / Mobile / AI / Independent) with 3D tilt cards and a detail modal for each project
- Scroll-drawn experience and education timeline
- Contact section with copy-to-clipboard and a form that opens your email app with the message filled in
- `Ctrl / ⌘ + K` command palette for quick navigation
- Scroll progress bar, active-section nav, back-to-top button, fully responsive, respects reduced-motion settings

## Editing content

All text (profile, skills, projects, timeline, links) lives in [`src/data/portfolio.js`](src/data/portfolio.js).
The downloadable CV is [`public/Aman_Gadwal_Resume.pdf`](public/Aman_Gadwal_Resume.pdf). Replace that file to update it.

## Scripts

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run deploy   # build and publish to GitHub Pages (gh-pages branch)
```

> `package.json` overrides Rollup with `@rollup/wasm-node`. Windows Application Control blocks Rollup's native binary on this machine; the WebAssembly build behaves the same.
