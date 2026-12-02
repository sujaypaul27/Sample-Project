# Architecture Overview — R.M.D. Engineering College Website

## Stack

- **Markup & Metadata**: Semantic HTML5 (`index.html`) with Open Graph tags, `EducationalOrganization` JSON-LD structured data, and `<meta name="color-scheme" content="light dark">` FOUC-prevention script.
- **Styling**: Pure CSS (`src/styles/`) using CSS custom properties, `light-dark()` color tokens derived from the R.M.D. crest (`#3870C0` / `#2B5EA8`), an `8px` spacing scale, responsive grids (`360px+`), `prefers-reduced-motion`, and `:user-invalid` / `:user-valid` form validation styling.
- **Application**: React 19 (`src/App.jsx`, `src/components/`, `src/pages/`, `src/data/collegeData.js`) bundled with Vite and tested with Vitest + React Testing Library.

## Directory Structure

```text
.
├── index.html
├── public/images/rmd-logo.png
├── docs/
│   ├── architecture.md
│   ├── content-sources.md
│   └── content-to-verify.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── data/collegeData.js
    ├── styles/
    │   ├── tokens.css
    │   ├── global.css
    │   ├── layout.css
    │   ├── pages.css
    │   └── forms.css
    ├── components/
    │   ├── Logo.jsx
    │   ├── Navbar.jsx
    │   ├── NoticeTicker.jsx
    │   ├── SearchDialog.jsx
    │   ├── ThemeToggle.jsx
    │   ├── EnquiryForm.jsx
    │   └── Footer.jsx
    ├── pages/
    └── tests/
```
