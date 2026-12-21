# Praveenkumar Karuppan — Developer Portfolio

Personal software engineering portfolio hosted on GitHub Pages at **https://imkpraveen.github.io/**.

## Overview

A fast, zero-framework static portfolio built with semantic HTML5, modern Vanilla CSS (dual dark/light themes), and lightweight Vanilla JavaScript. All profile details, skills, career timeline, anonymized enterprise & public project case studies, education, honors, and 38 certifications live in a single data module (`assets/js/data.js`).

## Pages

- `index.html` — Homepage (Hero, About, Skills Matrix, Featured Case Studies, Experience Timeline, Engineering Focus, Credentials & Honors, Contact)
- `projects.html` — 7 filterable case studies (anonymized enterprise systems + public GitHub repositories)
- `experience.html` — Full verified career timeline (PwC AC, Cognizant, Capgemini 3-role progression)
- `education.html` — Formal education, honors, and searchable/filterable list of 38 certifications
- `research.html` — Engineering notes and technical focus areas
- `design.html` — Preserved UI/UX and mockup SVG gallery
- `reference.html` — References & LinkedIn recommendations pointer
- `event.html` — Events and community talks page
- `404.html` — Custom GitHub Pages 404 page

## Structure

```text
.
├── assets/
│   ├── css/main.css                         # Unified design system (dark & light themes)
│   ├── docs/Praveenkumar_Karuppan_Resume.pdf
│   ├── images/                              # Headshot, company/issuer logos, favicon, gallery SVGs
│   └── js/
│       ├── data.js                          # Single source of truth for all portfolio content
│       └── main.js                          # Shared header, footer, theme toggle, filters & renderers
├── index.html
├── projects.html
├── experience.html
├── education.html
├── research.html
├── design.html
├── reference.html
├── event.html
└── 404.html
```

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.
