**English** | [ภาษาไทย](./README.th.md)

<p align="center">
  <img src="./docs/assets/resucraft-banner.svg" alt="ResuCraft — Privacy-First A4 Resume Studio" width="100%" />
</p>

<h1 align="center">ResuCraft</h1>

<p align="center">
  Privacy-first, client-side A4 resume studio with live preview, 6 modern templates, bilingual EN/TH support, portable <code>.resume.json</code> files, and high-DPI PNG &amp; PDF export.
</p>

<p align="center">
  <a href="https://engasnm111.github.io/resucraft/"><strong>Live App on GitHub Pages</strong></a>
  ·
  <a href="https://github.com/engasnm111/resucraft/actions/workflows/ci.yml">CI Status</a>
  ·
  <a href="https://github.com/engasnm111/resucraft/actions/workflows/deploy.yml">Pages Deployment</a>
</p>

---

## Why ResuCraft

- **Zero database, zero server uploads:** Every draft stays inside your browser's `localStorage`. Nothing is transmitted to a backend server.
- **Portable `.resume.json` backup files:** Save your entire resume (including your compressed profile photo, custom font sizes, and spacing) as a single JSON file. Import it anytime on any device, or drag and drop it onto the studio window. Legacy v1 resume JSON exports migrate automatically.
- **Multi-resume workspace:** Keep multiple tailored versions locally (create from blank or EN/TH sample presets, rename, duplicate, delete, or clear all browser data).
- **Exact A4 auto-fit engine:** Real-time `794 × 1123 px` canvas scales content cleanly to fit a single A4 sheet without clipping.
- **Dual-mode client-side export:**
  - **PNG (3x DPI):** Crisp `2382 × 3369 px` image rendered via `modern-screenshot` with Thai/English web fonts intact.
  - **PDF (1-click download):** High-resolution A4 PDF generated directly in the browser via `jsPDF`.
  - **Print / Vector PDF:** Precision `@media print` stylesheet that preserves auto-fit scaling for selectable, ATS-readable text PDFs via the browser print dialog.
- **Bilingual EN / TH & Dual Themes:** Toggle editor UI language (English / Thai), resume section heading language (English / Thai), and Dark / Light studio themes independently.
- **XSS-safe React rendering:** All templates render via React JSX with Zod v4 boundary validation on every imported file.

---

## Templates

| Template | Layout | Best For |
| --- | --- | --- |
| **Modern Slate** | Dark 1/3 sidebar + white 2/3 main canvas | Software, product, and general corporate roles |
| **Ivory Minimalist** | Centered serif header on warm `#FAFAF9` paper | Academic, legal, consulting, and executive roles |
| **Tech Emerald** | Dark header banner, timeline history, skill pills | Engineering, DevOps, and technical leads |
| **Creative Lavender** | Accent top rule, ringed avatar rail, 2-column skills | Design, marketing, and creative portfolios |
| **ATS Classic** | Linear single-column high-contrast layout | ATS-sensitive applications and strict HR portals |
| **Executive Grid** | Top accent header + balanced 2/3 & 1/3 rail | Senior leadership and multi-section CVs |

Every template supports optional **Projects**, **Certifications**, and **Languages** sections, per-field visibility toggles, 6 Google Fonts (`Prompt`, `Sarabun`, `Noto Sans Thai`, `Inter`, `Lora`, `Playfair Display`), custom accent colors, profile photo resizing (`40–250 px`), and fine-grained font size and spacing overrides.

---

## Tech Stack

- **UI & Build:** React 19, TypeScript (strict), Vite 8, Tailwind CSS v4, Lucide Icons
- **State & Validation:** Zustand (`localStorage` persistence with quota handling), Zod v4
- **Export:** `modern-screenshot`, `jsPDF`, native A4 print CSS
- **Quality & CI/CD:** Vitest, Testing Library (`jsdom`), ESLint, GitHub Actions, GitHub Pages

---

## Portable `.resume.json` Format

Exports wrap your resume in a versioned bundle so future schema upgrades stay backward-compatible:

```json
{
  "format": "resucraft-resume",
  "schemaVersion": 2,
  "exportedAt": "2026-12-23T00:00:00.000Z",
  "resume": {
    "id": "...",
    "title": "Frontend Engineer CV",
    "personal": { "name": "...", "jobTitle": "...", "profileImage": "data:image/webp;base64,...", "contact": {} },
    "experience": [],
    "education": [],
    "skills": [],
    "projects": [],
    "certifications": [],
    "languages": [],
    "visibility": {},
    "styling": {}
  }
}
```

Profile photos are resized client-side (max `512 × 512 px`, WebP/JPEG DataURL) before saving so exported `.resume.json` files remain compact and self-contained.

---

## Local Development

### Prerequisites

- Node.js 22+ (Node 20+ supported)
- npm 10+

### Commands

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

### Verification & Production Build

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

To test the exact GitHub Pages subpath locally:

```bash
# macOS / Linux
VITE_BASE_PATH=/resucraft/ npm run build
npm run preview

# Windows PowerShell
$env:VITE_BASE_PATH="/resucraft/"; npm run build; npm run preview
```

---

## Project Structure

```text
resucraft/
├── .github/workflows/
│   ├── ci.yml                 # Lint, typecheck, test, build on dev/main & PRs
│   └── deploy.yml             # Automated GitHub Pages build & deploy on main
├── docs/assets/
│   └── resucraft-banner.svg   # Vector banner for EN/TH documentation
├── public/
│   └── favicon.svg            # ResuCraft geometric SVG emblem
├── src/
│   ├── components/
│   │   ├── editor/            # General, Contact, Experience, Education, Skills, Extras, Design tabs
│   │   ├── ui/                # Accessible Modal & ToastProvider
│   │   ├── BrandLogo.tsx      # Reusable SVG logo mark & wordmark
│   │   ├── EditorPanel.tsx
│   │   ├── Navbar.tsx
│   │   └── PreviewPanel.tsx
│   ├── data/presets.ts        # Fictional EN/TH starter samples & blank factory
│   ├── hooks/useA4AutoFit.ts  # Iterative 794×1123 A4 auto-fit engine
│   ├── i18n/translations.ts   # EN/TH UI dictionary & resume section headings
│   ├── schemas/resumeSchema.ts# Single-source Zod v4 schemas & inferred types
│   ├── store/useResumeStore.ts# Multi-resume Zustand store + safe localStorage
│   ├── styles/                # Tailwind v4 theme tokens & A4 print stylesheet
│   ├── templates/             # 6 XSS-safe React templates & shared defaults
│   ├── utils/                 # Export (PNG/PDF), image compression, filename, JSON import/export
│   └── __tests__/             # Vitest + Testing Library unit & template specs
├── README.md                  # English documentation
├── README.th.md               # Thai documentation
├── index.html
└── vite.config.ts
```

---

## CI/CD & GitHub Pages Workflow

1. All development happens on the `dev` branch.
2. Pushing `dev` or opening a Pull Request to `main` triggers **CI** (`lint`, `typecheck`, `test`, `build`).
3. Merging into `main` triggers **Deploy to GitHub Pages**, building with `VITE_BASE_PATH=/resucraft/` and publishing the static `dist/` artifact to **`https://engasnm111.github.io/resucraft/`**.

---

## Privacy Note

Starter samples use fictional contact information. Your edits and uploaded photos never leave your browser unless you explicitly export a file.

## License

MIT License
