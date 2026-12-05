# My Portfolio website

Personal portfolio of Sk Sarfaraj Ali, a developer and designer based in India.

## Stack

- Next.js App Router and React for the framework and page rendering
- TypeScript/TSX for the Next.js route and React client component
- HTML, CSS and JavaScript for the portfolio content, styling and existing interactions

## Run locally

```sh
npm.cmd install
npm.cmd run dev
```

Open http://localhost:4173. The `predev` and `prebuild` steps sync the portfolio's browser assets into `public/portfolio` automatically.

## Project files

- `app/page.tsx` — server-rendered Next.js route using the existing portfolio markup
- `components/PortfolioView.tsx` — React component that loads the portfolio interactions
- `index.html` — page content and structure
- `style.css`, `enhancements.css`, `footer-reveal.css` and `whatsapp-swipe.css` — layout, responsive styles and visual effects
- `app.js`, `enhancements.js`, `footer-reveal.js` and `whatsapp-swipe.js` — interactions and animations
- `portrait.png` — portfolio portrait

The opening loader keeps its greeting animation; its numeric counter and bottom progress line have been removed. Page entrance and section reveals respect reduced-motion preferences.

## Contact

Email: [sksarfarajali824@gmail.com](mailto:sksarfarajali824@gmail.com)

WhatsApp: +91 98327 22644

Featured project: [FealityItaly](https://fealityitaly.com)
