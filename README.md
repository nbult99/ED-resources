# ED Discharge Instructions — Adult & Pediatric Epic Copy-Paste Library

A fast, zero-dependency static web app for Emergency Medicine clinicians to search, toggle between **English** and **Español**, customize, and copy plain-language discharge instructions directly into Epic (After Visit Summary / Discharge Instructions).

**Live Site:** https://nbult99.github.io/ED-resources/

## Features

- **67 Adult & Pediatric Conditions Across 10 Sections:**
  - Breathing, Cold & ENT (10)
  - Eye & Dental (4)
  - Heart, Chest & Fainting (5)
  - Stomach & Digestive (8)
  - Urinary & Women's Health (6)
  - Back, Bones & Joints (10)
  - Cuts, Stitches & Abscesses (5)
  - Skin, Allergies & Burns (4)
  - Head, Concussion & Dizziness (3)
  - Pediatrics (12)
- **Plain-Language Patient Framework:** Concise patient-friendly paragraphs following ACEP and AHRQ discharge planning best practices (home care, medications, follow-up timing, and return precautions).
- **One-Click English / Español Toggle:** Click any instruction and toggle between English and Spanish for rapid bilingual Epic copy-paste.
- **Instant Bilingual Search (`/` shortcut):** Matches English and Spanish titles, clinical abbreviations (`MVC`, `RSV`, `BPPV`, `UTI`, `I&D`, `PECARN`), tags, and body text.
- **Clinician References Modal:** 27 evidence-based guidelines (ACEP, AHRQ, CDC, AAP, IDSA, AAO, AGA, AUA, ACR, ABA, PECARN) kept separate from patient copy text.
- **Pinned Favorites, Night-Shift Dark Mode & Clean Print Support.**

## Adding or Editing Instructions

All instructions and references live in [`data/instructions.js`](data/instructions.js). Each entry contains `id`, `title`, `titleEs`, `system`, `tags`, `summary`, `content` (English), and `contentEs` (Spanish).

> **Disclaimer:** Clinical reference tool only. Always review and tailor discharge instructions to each individual patient prior to placing them in the EHR.
