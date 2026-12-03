# XABEEBJR-DEV Portfolio (React + Vite + Tailwind)

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build      # output goes to dist/
npm run preview
```

## Deploy to Netlify
**Option A (recommended): from GitHub**
1. Push this folder to a GitHub repository.
2. On Netlify: Add new site, Import from Git, choose the repo.
3. Build command `npm run build`, publish directory `dist` (already set in `netlify.toml`).

**Option B: drag and drop**
1. Run `npm install` then `npm run build`.
2. Drag the generated `dist/` folder onto https://app.netlify.com/drop

## Project structure
```
src/
  config.js            your name, links, email, photo
  data.js              projects, skills, case studies, nav pages
  App.jsx              page router (hash based)
  hooks/usePage.js
  components/          Nav, Footer, Logo, Icons, Brand logos, Mockups, ...
  sections/            Hero, TechStrip, Templates, Gallery, Why, Skills, Work, About, Contact, CTA
  assets/profile.jpg   your photo
```
Edit your details in `src/config.js` and your content in `src/data.js`.
