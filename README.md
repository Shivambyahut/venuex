# Event company website (Next.js)
1. `npm install`
2. `npm run dev`  -> http://localhost:3000
3. `npm run build` -> static site in `out/` (upload to Netlify / Cloudflare Pages / any hosting)

Change text: `data/site.js`. Change images: replace files in `public/images/` (keep the same names, or update the paths in `data/site.js`).
Contact form: paste a Formspree or Web3Forms URL in `formEndpoint` inside `data/site.js`.
