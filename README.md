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
- **Per-Condition American Society Reference Links:** Directly below the editable text box, clinicians can click straight through to the verified US medical society guideline (ACEP, AHA/ACC, AAP, IDSA, ATS, NHLBI/NAEPP, AAO-HNS, AAO, ADA, AGA, ACG, ASCRS, SAGES, AUA, ACOG, ACP, ACR, AAOS, AAFP, AAD, AAAAI/ACAAI, ABA, SAEM GRACE-3, NASPGHAN, PECARN, CDC, AHRQ) — kept separate from patient copy text.
- **Full Clinician References Modal:** Click **References** in the top bar for the complete clickable directory of all 35+ verified American society guidelines.
- **Pinned Favorites, Night-Shift Dark Mode & Clean Print Support.**

## Adding or Editing Instructions

All instructions and references live in [`data/instructions.js`](data/instructions.js). Each entry contains `id`, `title`, `titleEs`, `system`, `tags`, `summary`, `content` (English), and `contentEs` (Spanish).

> **Disclaimer:** Clinical reference tool only. Always review and tailor discharge instructions to each individual patient prior to placing them in the EHR.
