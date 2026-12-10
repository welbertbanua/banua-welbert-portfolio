# Welbert R. Banua - JSON-Driven Portfolio

**Author:** Welbert R. Banua
**Section:** BSIT2 - AIBR1
**Course:** IT 110 - Final Project

## Description
A personal portfolio website with a space-themed design. All content (profile, skills, education, projects, and contact links) is stored in `data/portfolio.json`. JavaScript loads it with `fetch()` and builds the page with the DOM, so nothing about the portfolio is hardcoded in the HTML.

## Technologies
HTML5, CSS3 (Flexbox, Grid, media queries), vanilla JavaScript, JSON, GitHub Pages

## Features
- All sections rendered from JSON: skills, projects, education, social links, and interests
- Loading indicator and a visible error message if the JSON cannot load
- Dark/light mode that remembers the visitor's choice
- Mobile menu, project filter by technology, and back-to-top button
- Responsive layout and visible keyboard focus styles

## Add a project
Add a new object to the `projects` array in `data/portfolio.json` with `title`, `description`, `image`, `technologies`, and `link` (and optionally `demo`). It appears after a refresh, with no HTML or JavaScript changes.

## Links
- Repository: https://github.com/welbertbanua/banua-welbert-portfolio
- Live site: https://welbertbanua.github.io/banua-welbert-portfolio/

## Screenshots
| Desktop | Mobile |
|---|---|
| ![Desktop view of the portfolio](screenshots/desktop.png) | ![Mobile view of the portfolio](screenshots/mobile.png) |
