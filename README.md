**English** | [ภาษาไทย](./README.th.md)

<p align="center">
  <img src="./docs/assets/resucraft-logo.svg" alt="ResuCraft Logo" width="84" height="84" />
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

<p align="center">
  <img src="./docs/assets/resucraft-banner.svg" alt="ResuCraft — Privacy-First A4 Resume Studio Banner" width="100%" />
</p>

---

## App Preview

| Studio Dark Mode (English) | Studio Light Mode (Thai) |
| :---: | :---: |
| <img src="./docs/assets/preview-studio-dark.png" alt="ResuCraft Studio Dark Mode in English" width="100%" /> | <img src="./docs/assets/preview-studio-light-th.png" alt="ResuCraft Studio Light Mode in Thai" width="100%" /> |

---

## Rendered A4 Samples

All samples below are captured directly from the live A4 preview (`794 × 1123 px`) using the built-in fictional sample data.

| Modern Slate (English) | Tech Emerald (Thai) |
| :---: | :---: |
| <img src="./docs/assets/sample-a4-modern-slate-en.png" alt="Modern Slate English A4 Resume Sample" width="380" /> | <img src="./docs/assets/sample-a4-tech-emerald-th.png" alt="Tech Emerald Thai A4 Resume Sample" width="380" /> |

| ATS Classic (English) | Executive Grid (Thai) |
| :---: | :---: |
| <img src="./docs/assets/sample-a4-ats-classic-en.png" alt="ATS Classic English A4 Resume Sample" width="380" /> | <img src="./docs/assets/sample-a4-executive-grid-th.png" alt="Executive Grid Thai A4 Resume Sample" width="380" /> |

---

## Sample Data (Ready to Import)

Download either sample file and click **Import** (or drag and drop the file onto the ResuCraft window) to load a complete resume immediately:

- **English Sample:** [docs/samples/sample-en.resume.json](./docs/samples/sample-en.resume.json) (`Sample Candidate — Senior Product Engineer`, `modern-slate`)
- **Thai Sample:** [docs/samples/sample-th.resume.json](./docs/samples/sample-th.resume.json) (`ตัวอย่าง นามสมมติ — Full Stack Developer`, `tech-emerald`)

Both files are validated in CI against the Zod v4 `resumeBundleSchema`.

<details>
<summary><strong>Preview full English sample JSON (<code>sample-en.resume.json</code>)</strong></summary>

```json
{
  "format": "resucraft-resume",
  "schemaVersion": 2,
  "exportedAt": "2026-12-23T00:00:00.000Z",
  "resume": {
    "id": "sample-en-demo",
    "title": "Sample Candidate — Product Engineer",
    "updatedAt": "2026-12-23T00:00:00.000Z",
    "personal": {
      "name": "Sample Candidate",
      "jobTitle": "Senior Product Engineer",
      "summary": "Product-focused software engineer with 6+ years building accessible, high-throughput web applications in TypeScript, React, and Go. Experienced in leading frontend architecture, designing local-first tools, and shipping measurable performance improvements across B2B developer platforms.",
      "profileImage": null,
      "contact": {
        "phone": "+1 (555) 014-8920",
        "email": "sample.candidate@example.com",
        "address": "San Francisco, CA",
        "linkedin": "linkedin.com/in/sample-candidate-demo",
        "website": "sample-candidate.example.com"
      }
    },
    "experience": [
      {
        "id": "sample-en-exp-1",
        "jobTitle": "Senior Product Engineer",
        "company": "Northwind Cloud Tools",
        "period": "May 2023 - Present",
        "details": [
          "Architected a real-time workspace canvas in React 19 and TypeScript used daily by engineering teams.",
          "Reduced initial bundle payload by 42% by introducing route-level code splitting and removing legacy chart dependencies.",
          "Mentored four engineers on schema-driven validation, automated testing with Vitest, and accessible UI semantics."
        ]
      },
      {
        "id": "sample-en-exp-2",
        "jobTitle": "Full Stack Software Engineer",
        "company": "Harbor Logistics Systems",
        "period": "Mar 2020 - Apr 2023",
        "details": [
          "Built fleet scheduling dashboards and REST APIs with Node.js, PostgreSQL, and Tailwind CSS.",
          "Designed offline-capable dispatch forms with JSON snapshot import/export for field operations.",
          "Automated CI/CD pipelines on GitHub Actions with strict linting, typechecking, and regression suites."
        ]
      }
    ],
    "education": [
      {
        "id": "sample-en-edu-1",
        "degree": "B.Sc. in Computer Science",
        "institution": "Pacific State University",
        "period": "2016 - 2020",
        "gpax": "3.74 (Cum Laude)"
      }
    ],
    "skills": [
      {
        "id": "sample-en-skill-1",
        "category": "Languages",
        "items": "TypeScript, JavaScript, Go, SQL, HTML, CSS"
      },
      {
        "id": "sample-en-skill-2",
        "category": "Frameworks",
        "items": "React, Vite, Next.js, Tailwind CSS, Node.js, Express"
      },
      {
        "id": "sample-en-skill-3",
        "category": "Tooling & Cloud",
        "items": "GitHub Actions, Docker, PostgreSQL, Vitest, Playwright"
      }
    ],
    "projects": [
      {
        "id": "sample-en-proj-1",
        "name": "ResuCraft Studio",
        "role": "Creator",
        "period": "2026",
        "url": "github.com/example/resucraft",
        "description": "Local-first A4 resume builder featuring Zod schema validation, 6 templates, and client-side PNG/PDF export."
      }
    ],
    "certifications": [
      {
        "id": "sample-en-cert-1",
        "name": "Certified Cloud Developer Associate",
        "issuer": "Open Cloud Institute",
        "year": "2024"
      }
    ],
    "languages": [
      {
        "id": "sample-en-lang-1",
        "name": "English",
        "proficiency": "Native"
      },
      {
        "id": "sample-en-lang-2",
        "name": "Spanish",
        "proficiency": "Conversational"
      }
    ],
    "visibility": {
      "profileImage": true,
      "jobTitle": true,
      "summary": true,
      "phone": true,
      "email": true,
      "address": true,
      "linkedin": true,
      "website": true,
      "experience": true,
      "education": true,
      "skills": true,
      "projects": true,
      "certifications": true,
      "languages": true
    },
    "styling": {
      "template": "modern-slate",
      "primaryColor": "#10b981",
      "fontFamily": "Inter",
      "fontSize": "medium",
      "margins": "normal",
      "sectionLanguage": "en",
      "customSizes": {},
      "customGaps": {}
    }
  }
}
```

</details>

---

## Why ResuCraft

- **Zero database, zero server uploads:** Every draft stays inside your browser's `localStorage`. Nothing is transmitted to a backend server.
- **Portable `.resume.json` backup files:** Save your entire resume (including your compressed profile photo, custom font sizes, and spacing) as a single JSON file. Import it anytime on any device, or drag and drop it onto the studio window. Legacy v1 resume JSON exports migrate automatically.
- **Multi-resume workspace:** Keep multiple tailored versions locally (create from blank or EN/TH sample presets, rename, duplicate, delete, or clear all browser data).
- **Exact A4 auto-fit engine:** Real-time `794 × 1123 px` canvas scales content cleanly to fit a single A4 sheet without clipping.
- **Dual-mode client-side export:**
  - **PNG (3x DPI):** Crisp `2382 × 3369 px` image rendered via `modern-screenshot` with Thai/English web fonts intact.
  - **PDF (1-click download):** High-resolution A4 PDF generated directly in the browser via `jsPDF` with Thai Unicode filename preservation.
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

Exports wrap your resume in a versioned bundle so future schema upgrades stay backward-compatible. Profile photos are resized client-side (max `512 × 512 px`, WebP/JPEG DataURL) before saving so exported `.resume.json` files remain compact and self-contained.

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
│   ├── ci.yml                         # Lint, typecheck, test, build on dev/main & PRs
│   └── deploy.yml                     # Automated GitHub Pages build & deploy on main
├── docs/
│   ├── assets/
│   │   ├── resucraft-logo.svg         # Standalone ResuCraft emblem
│   │   ├── resucraft-banner.svg       # Vector banner for EN/TH documentation
│   │   ├── preview-studio-dark.png    # Studio screenshot (Dark / EN)
│   │   ├── preview-studio-light-th.png# Studio screenshot (Light / TH)
│   │   ├── sample-a4-modern-slate-en.png
│   │   ├── sample-a4-tech-emerald-th.png
│   │   ├── sample-a4-ats-classic-en.png
│   │   └── sample-a4-executive-grid-th.png
│   └── samples/
│       ├── sample-en.resume.json      # Ready-to-import English sample resume
│       └── sample-th.resume.json      # Ready-to-import Thai sample resume
├── public/
│   └── favicon.svg                    # ResuCraft geometric SVG favicon
├── src/
│   ├── components/
│   │   ├── editor/                    # General, Contact, Experience, Education, Skills, Extras, Design tabs
│   │   ├── ui/                        # Accessible Modal & ToastProvider
│   │   ├── BrandLogo.tsx              # Reusable SVG logo mark & wordmark
│   │   ├── EditorPanel.tsx
│   │   ├── Navbar.tsx
│   │   └── PreviewPanel.tsx
│   ├── data/presets.ts                # Fictional EN/TH starter samples & blank factory
│   ├── hooks/useA4AutoFit.ts          # Iterative 794×1123 A4 auto-fit engine
│   ├── i18n/translations.ts           # EN/TH UI dictionary & resume section headings
│   ├── schemas/resumeSchema.ts        # Single-source Zod v4 schemas & inferred types
│   ├── store/useResumeStore.ts        # Multi-resume Zustand store + safe localStorage
│   ├── styles/                        # Tailwind v4 theme tokens & A4 print stylesheet
│   ├── templates/                     # 6 XSS-safe React templates & shared defaults
│   ├── utils/                         # Export (PNG/PDF), image compression, filename, JSON import/export
│   └── __tests__/                     # Vitest + Testing Library unit & template specs
├── README.md                          # English documentation
├── README.th.md                       # Thai documentation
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
