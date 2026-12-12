# Tanvi Chiman — Illustrated Portfolio

React + Vite, plain CSS, hand-built SVG illustrations. No UI libraries.

```
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
```

## Deploy to Vercel
- **GitHub:** upload this folder to a new repository, then on vercel.com click *Add New → Project*, pick the repo and press *Deploy*. `vercel.json` already sets the build.
- **CLI:** in this folder run `npx vercel --prod`.

## Edit your details
Everything lives in `src/data/site.js`:
- `email`, `phone`, `linkedin`, `github`: empty values are hidden automatically
- `cvUrl`: put your CV PDF in `public/` and set e.g. `./Tanvi-Chiman-CV.pdf` to show a "Download CV" button
- `formEndpoint`: paste a Formspree URL to receive form submissions directly (otherwise the form opens the visitor's email app)
- `projects[].url`: repo or live-demo link per project
- `education`: add your bachelor's degree
- `experience`: roles and bullet points

## Structure
```
src/
  data/site.js        all content
  scenes/             SVG illustrations (hero planet, service islands, project modules, …)
  components/         page sections
  hooks/              theme (space / daylight) and scroll reveal
  styles/             global tokens + section styles
```
