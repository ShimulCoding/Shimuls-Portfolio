# Shimul Chowdhury's portfolio

My personal website: teaching, research, projects and background.

The opening section is a small working demo. Two made-up voice signals are mixed into two microphones and then separated in the browser with FastICA (`src/ica.js`). It is an illustration, not a result from my thesis.

Each project also has a small piece to try: drawing with Bresenham lines and eight-way symmetry (`src/raster.js`), a simplified picture of duplicate-payment protection, and a program shown next to the real output of our compiler.

## Edit the text

All text is in `src/content.js`. Change it there and the page updates.

## Run it

```bash
npm install
npm start
```

`npm test` checks the separation and the drawing code. `npm run build` makes the production version.

Built with React and hosted on Vercel: https://shimuls-portfolio.vercel.app
