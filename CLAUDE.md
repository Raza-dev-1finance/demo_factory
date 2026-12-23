# Factory demo

A small savings-goal calculator used to test the software factory. Plain HTML, CSS and JavaScript with no dependencies or build step.

- `src/calc.js`: pure calculation functions, no DOM access. All maths lives here.
- `src/app.js`: reads the form and updates the page.
- `styles.css`: colours and spacing come from the variables in `:root`.
- `npm test` runs the tests; `npm start` serves the site on http://localhost:4173.

Conventions: show money in rupees with `formatRupees`; put user text on the page with `textContent`, never `innerHTML`; do not add dependencies.
