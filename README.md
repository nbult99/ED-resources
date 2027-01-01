# ED Discharge Instructions — Epic Copy-Paste Library

A fast, zero-dependency static web app for Emergency Medicine clinicians to search, customize, and copy plain-text discharge instructions directly into Epic (After Visit Summary / Discharge Instructions).

## Features

- **Organized by Organ System:** Cardiovascular, Trauma & Ortho, Gastrointestinal, Wounds & Skin, Pulmonary & ENT, Neurology, GU & OB/GYN, and General & Allergy.
- **Instant Search (`/` shortcut):** Matches presentation names, clinical abbreviations (e.g. `MVC`, `ACS`, `UTI`, `I&D`, `BPPV`), tags, and full instruction text.
- **One-Click Copy for Epic:** Clean plain-text formatting with no HTML/Markdown artifacts, plus quick dropdowns (follow-up windows, suture removal timelines, packing plans) and inline editing before copying.
- **Pinned Favorites & Night-Shift Dark Mode:** Saved automatically in the browser (`localStorage`).
- **Clean Print Support:** Prints only the discharge instructions without UI chrome.

## Publish to GitHub Pages

1. Create a new repository on GitHub (e.g., `ED-resources`).
2. Push this directory to your new repository:
   ```bash
   git remote add origin https://github.com/<your-username>/ED-resources.git
   git push -u origin main
   ```
3. In your GitHub repo, go to **Settings → Pages**:
   - Under **Build and deployment**, set **Source** to **Deploy from a branch** (`main` / `/ (root)`) — or **GitHub Actions** (uses `.github/workflows/pages.yml`).
4. Your site will be live at `https://<your-username>.github.io/ED-resources/`.

## Adding or Editing Instructions

All instructions live in [`data/instructions.js`](data/instructions.js). Add a new object to `window.ED_INSTRUCTIONS` with `id`, `title`, `system`, `tags`, `summary`, optional `quickOptions`, and `content`.

> **Disclaimer:** Clinical reference tool only. Always review and tailor discharge instructions to each individual patient prior to placing them in the EHR.
