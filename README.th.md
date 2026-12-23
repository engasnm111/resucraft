[English](./README.md) | **ภาษาไทย**

<p align="center">
  <img src="./docs/assets/resucraft-logo.svg" alt="โลโก้ ResuCraft" width="84" height="84" />
</p>

<h1 align="center">ResuCraft</h1>

<p align="center">
  สตูดิโอสร้างเรซูเม่ขนาด A4 ที่ทำงานบนเบราว์เซอร์ 100% ไม่เก็บฐานข้อมูลฝั่งเซิร์ฟเวอร์ มาพร้อม 6 เทมเพลต รองรับภาษาไทย/อังกฤษเต็มรูปแบบ ไฟล์สำรอง <code>.resume.json</code> และส่งออก PNG/PDF ความคมชัดสูง
</p>

<p align="center">
  <a href="https://engasnm111.github.io/resucraft/"><strong>เปิดใช้งานเว็บจริงบน GitHub Pages</strong></a>
  ·
  <a href="https://github.com/engasnm111/resucraft/actions/workflows/ci.yml">สถานะ CI</a>
  ·
  <a href="https://github.com/engasnm111/resucraft/actions/workflows/deploy.yml">สถานะ Deploy</a>
</p>

<p align="center">
  <img src="./docs/assets/resucraft-banner.svg" alt="แบนเนอร์ ResuCraft — สตูดิโอสร้างเรซูเม่ A4 เน้นความเป็นส่วนตัว" width="100%" />
</p>

---

## ตัวอย่างหน้าเว็บ (App Preview)

| ธีมมืด (Dark Mode / ภาษาอังกฤษ) | ธีมสว่าง (Light Mode / ภาษาไทย) |
| :---: | :---: |
| <img src="./docs/assets/preview-studio-dark.png" alt="ตัวอย่างหน้าเว็บ ResuCraft ธีมมืดภาษาอังกฤษ" width="100%" /> | <img src="./docs/assets/preview-studio-light-th.png" alt="ตัวอย่างหน้าเว็บ ResuCraft ธีมสว่างภาษาไทย" width="100%" /> |

---

## ตัวอย่างหน้าเรซูเม่ A4 ที่แสดงผลจริง

ภาพตัวอย่างด้านล่างจับจากหน้า A4 Preview จริง (`794 × 1123 px`) ด้วยข้อมูลตัวอย่างสมมติที่มาพร้อมในระบบ

| Modern Slate (ตัวอย่างภาษาอังกฤษ) | Tech Emerald (ตัวอย่างภาษาไทย) |
| :---: | :---: |
| <img src="./docs/assets/sample-a4-modern-slate-en.png" alt="ตัวอย่างเรซูเม่ A4 เทมเพลต Modern Slate ภาษาอังกฤษ" width="380" /> | <img src="./docs/assets/sample-a4-tech-emerald-th.png" alt="ตัวอย่างเรซูเม่ A4 เทมเพลต Tech Emerald ภาษาไทย" width="380" /> |

| ATS Classic (ตัวอย่างภาษาอังกฤษ) | Executive Grid (ตัวอย่างภาษาไทย) |
| :---: | :---: |
| <img src="./docs/assets/sample-a4-ats-classic-en.png" alt="ตัวอย่างเรซูเม่ A4 เทมเพลต ATS Classic ภาษาอังกฤษ" width="380" /> | <img src="./docs/assets/sample-a4-executive-grid-th.png" alt="ตัวอย่างเรซูเม่ A4 เทมเพลต Executive Grid ภาษาไทย" width="380" /> |

---

## ข้อมูลตัวอย่างพร้อมนำเข้า (Sample Data)

ดาวน์โหลดไฟล์ตัวอย่างด้านล่าง แล้วกดปุ่ม **นำเข้า** (หรือลากไฟล์วางบนหน้าเว็บ ResuCraft) เพื่อทดลองใช้งานและปรับแต่งต่อได้ทันที:

- **ตัวอย่างภาษาอังกฤษ:** [docs/samples/sample-en.resume.json](./docs/samples/sample-en.resume.json) (`Sample Candidate — Senior Product Engineer`, `modern-slate`)
- **ตัวอย่างภาษาไทย:** [docs/samples/sample-th.resume.json](./docs/samples/sample-th.resume.json) (`ตัวอย่าง นามสมมติ — Full Stack Developer`, `tech-emerald`)

ไฟล์ตัวอย่างทั้งสองไฟล์ถูกตรวจสอบความถูกต้องอัตโนมัติใน CI ด้วย Zod v4 (`resumeBundleSchema`)

<details>
<summary><strong>ดูข้อมูลตัวอย่างภาษาไทยแบบเต็ม (<code>sample-th.resume.json</code>)</strong></summary>

```json
{
  "format": "resucraft-resume",
  "schemaVersion": 2,
  "exportedAt": "2026-12-23T00:00:00.000Z",
  "resume": {
    "id": "sample-th-demo",
    "title": "ตัวอย่าง นามสมมติ — Full Stack Developer",
    "updatedAt": "2026-12-23T00:00:00.000Z",
    "personal": {
      "name": "ตัวอย่าง นามสมมติ",
      "jobTitle": "Senior Full Stack Developer",
      "summary": "นักพัฒนาซอฟต์แวร์ Full Stack ที่มีประสบการณ์มากกว่า 5 ปีในการออกแบบและพัฒนาเว็บแอปพลิเคชันรองรับผู้ใช้จำนวนมาก เชี่ยวชาญ TypeScript, React, Node.js และ PostgreSQL ให้ความสำคัญกับคุณภาพโค้ด ประสิทธิภาพ และการออกแบบประสบการณ์ผู้ใช้ที่ใช้งานได้จริง",
      "profileImage": null,
      "contact": {
        "phone": "080-000-0192",
        "email": "sample.th@example.com",
        "address": "กรุงเทพมหานคร ประเทศไทย",
        "linkedin": "linkedin.com/in/sample-th-demo",
        "website": "sample-th.example.com"
      }
    },
    "experience": [
      {
        "id": "sample-th-exp-1",
        "jobTitle": "Senior Full Stack Developer",
        "company": "บริษัท ไทยคลาวด์ โซลูชันส์ จำกัด (ตัวอย่าง)",
        "period": "มิ.ย. 2023 - ปัจจุบัน",
        "details": [
          "ออกแบบและพัฒนาระบบจัดการงานภายในองค์กรด้วย React, TypeScript และ Tailwind CSS รองรับภาษาไทยและอังกฤษ",
          "ปรับปรุงประสิทธิภาพการโหลดหน้าเว็บและการส่งออกเอกสาร PDF/PNG ฝั่งเบราว์เซอร์ ช่วยลดภาระเซิร์ฟเวอร์",
          "วางมาตรฐาน CI/CD บน GitHub Actions พร้อมชุดทดสอบอัตโนมัติและระบบตรวจสอบ Type Safety"
        ]
      },
      {
        "id": "sample-th-exp-2",
        "jobTitle": "Software Engineer",
        "company": "บริษัท สยามดิจิทัล ลอจิสติกส์ จำกัด (ตัวอย่าง)",
        "period": "เม.ย. 2020 - พ.ค. 2023",
        "details": [
          "พัฒนาระบบติดตามสถานะการขนส่งและแดชบอร์ดรายงานแบบเรียลไทม์ด้วย Node.js และ MongoDB",
          "ออกแบบ API และระบบนำเข้า/ส่งออกไฟล์ข้อมูลสำรอง JSON ที่ตรวจสอบความถูกต้องก่อนบันทึก"
        ]
      }
    ],
    "education": [
      {
        "id": "sample-th-edu-1",
        "degree": "วท.บ. วิทยาการคอมพิวเตอร์",
        "institution": "มหาวิทยาลัยตัวอย่างแห่งประเทศไทย",
        "period": "2016 - 2020",
        "gpax": "3.56 (เกียรตินิยมอันดับ 2)"
      }
    ],
    "skills": [
      {
        "id": "sample-th-skill-1",
        "category": "ภาษาโปรแกรม",
        "items": "TypeScript, JavaScript, Python, SQL, HTML, CSS"
      },
      {
        "id": "sample-th-skill-2",
        "category": "เฟรมเวิร์ก",
        "items": "React, Vite, Next.js, Node.js, Express, Tailwind CSS"
      },
      {
        "id": "sample-th-skill-3",
        "category": "เครื่องมือและคลาวด์",
        "items": "GitHub Actions, Docker, PostgreSQL, Vitest, Figma"
      }
    ],
    "projects": [
      {
        "id": "sample-th-proj-1",
        "name": "ResuCraft Resume Studio",
        "role": "ผู้พัฒนา",
        "period": "2026",
        "url": "github.com/example/resucraft",
        "description": "เว็บสร้างเรซูเม่ A4 ที่ทำงานบนเบราว์เซอร์ 100% ไม่เก็บฐานข้อมูล พร้อมส่งออก PNG/PDF และไฟล์สำรอง .resume.json"
      }
    ],
    "certifications": [
      {
        "id": "sample-th-cert-1",
        "name": "Web Accessibility & Performance Specialist",
        "issuer": "Thai Web Guild (Example)",
        "year": "2024"
      }
    ],
    "languages": [
      {
        "id": "sample-th-lang-1",
        "name": "ภาษาไทย",
        "proficiency": "ภาษาแม่"
      },
      {
        "id": "sample-th-lang-2",
        "name": "ภาษาอังกฤษ",
        "proficiency": "ระดับดี (สื่อสารและอ่านเขียนเอกสารเทคนิค)"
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
      "template": "tech-emerald",
      "primaryColor": "#10b981",
      "fontFamily": "Prompt",
      "fontSize": "medium",
      "margins": "normal",
      "sectionLanguage": "th",
      "customSizes": {},
      "customGaps": {}
    }
  }
}
```

</details>

---

## จุดเด่นของ ResuCraft

- **ไม่มีฐานข้อมูล ไม่ส่งข้อมูลออกเซิร์ฟเวอร์:** เรซูเม่และรูปภาพของคุณถูกเก็บไว้เฉพาะใน `localStorage` ของเบราว์เซอร์บนเครื่องคุณเองเท่านั้น
- **ไฟล์พกพา `.resume.json`:** สำรองข้อมูลทั้งหมด (รวมรูปโปรไฟล์ที่บีบอัดแล้ว ขนาดฟอนต์ และระยะห่าง) เป็นไฟล์เดียวเพื่อนำกลับมาแก้ไขต่อบนเครื่องไหนก็ได้ หรือลากไฟล์วางบนหน้าเว็บเพื่อนำเข้าทันที รองรับการแปลงไฟล์เรซูเม่รูปแบบเก่า (v1) อัตโนมัติ
- **จัดการหลายเรซูเม่ในเครื่องเดียว:** สร้างจากหน้าเปล่าหรือตัวอย่างภาษาไทย/อังกฤษ เปลี่ยนชื่อ คัดลอก ลบ และล้างข้อมูลทั้งหมดได้
- **ระบบ A4 Auto-Fit แบบเรียลไทม์:** คำนวณย่อสเกลหน้ากระดาษ `794 × 1123 px` อัตโนมัติให้พอดี 1 หน้า A4 เสมอ
- **ส่งออกเอกสารได้ 3 รูปแบบจากฝั่งเบราว์เซอร์:**
  - **PNG (3x DPI):** ภาพคมชัดขนาด `2382 × 3369 px` ด้วย `modern-screenshot` รองรับฟอนต์ไทย สระ และวรรณยุกต์ตรงกับหน้า Preview
  - **PDF (ดาวน์โหลดทันที):** สร้างไฟล์ A4 PDF ความละเอียดสูงในคลิกเดียวด้วย `jsPDF` โดยรักษาชื่อไฟล์ภาษาไทย
  - **Print / Vector PDF:** พิมพ์ผ่านเบราว์เซอร์ด้วย Print CSS ที่คงสัดส่วน Auto-Fit ได้ไฟล์ Vector ที่เลือกข้อความได้และเหมาะกับระบบ ATS
- **สลับภาษา EN / TH และธีม Dark / Light:** เปลี่ยนภาษาหน้าจอ ภาษาหัวข้อภายในเรซูเม่ และธีมสว่าง/มืดแยกกันอย่างอิสระ
- **ปลอดภัยจาก XSS:** ทุกเทมเพลตเรนเดอร์ด้วย React JSX และตรวจสอบข้อมูลไฟล์นำเข้าด้วย Zod v4

---

## เทมเพลตทั้งหมด (6 แบบ)

| เทมเพลต | รูปแบบเลย์เอาต์ | เหมาะสำหรับ |
| --- | --- | --- |
| **Modern Slate** | แถบข้างสีเข้ม 1/3 + พื้นหลักสีขาว 2/3 | สายไอที โปรดักต์ และงานออฟฟิศทั่วไป |
| **Ivory Minimalist** | จัดกึ่งกลางด้วยฟอนต์เซอริฟบนพื้นสีงาช้าง `#FAFAF9` | สายวิชาการ กฎหมาย ที่ปรึกษา และงานทางการ |
| **Tech Emerald** | เฮดเดอร์สีเข้ม ไทม์ไลน์งาน และป้ายทักษะ | สายวิศวกรซอฟต์แวร์ DevOps และ Tech Lead |
| **Creative Lavender** | แถบไล่สีด้านบน รูปโปรไฟล์มีกรอบวงแหวน ตารางทักษะ 2 คอลัมน์ | สายออกแบบ การตลาด และงานสร้างสรรค์ |
| **ATS Classic** | คอลัมน์เดียวอ่านเรียงลำดับชัดเจน | การสมัครงานผ่านระบบคัดกรอง ATS |
| **Executive Grid** | เฮดเดอร์แถบสีบน + คอลัมน์ 2/3 และกล่องข้อมูล 1/3 | ตำแหน่งบริหารและเรซูเม่ที่มีหลายหมวดหมู่ |

ทุกเทมเพลตรองรับหมวดเสริม **ผลงาน/โปรเจกต์**, **ใบรับรอง/การอบรม** และ **ภาษา** พร้อมสวิตช์เปิด-ปิดการแสดงผลรายฟิลด์และรายส่วน ฟอนต์ไทย/อังกฤษ 6 แบบ (`Prompt`, `Sarabun`, `Noto Sans Thai`, `Inter`, `Lora`, `Playfair Display`) สี Accent ปรับขนาดรูปโปรไฟล์ (`40–250 px`) และปรับขนาดตัวอักษร/ระยะห่างรายส่วนได้อย่างอิสระ

---

## เทคโนโลยีที่ใช้

- **Frontend & Build:** React 19, TypeScript (strict), Vite 8, Tailwind CSS v4, Lucide Icons
- **State & Validation:** Zustand (`localStorage` พร้อมดักจับพื้นที่เต็ม), Zod v4
- **Export:** `modern-screenshot`, `jsPDF`, Print CSS ขนาด A4
- **Testing & CI/CD:** Vitest, Testing Library (`jsdom`), ESLint, GitHub Actions, GitHub Pages

---

## การพัฒนาและการรันในเครื่อง

### ความต้องการของระบบ

- Node.js เวอร์ชัน 22 ขึ้นไป (รองรับ v20+)
- npm 10+

### คำสั่งใช้งาน

```bash
npm install
npm run dev
```

เปิดเบราว์เซอร์ไปที่ `http://localhost:5173`

### ตรวจสอบโค้ดและ Build

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

ทดสอบ Build แบบเดียวกับ GitHub Pages:

```powershell
# Windows PowerShell
$env:VITE_BASE_PATH="/resucraft/"; npm run build; npm run preview

# macOS / Linux
VITE_BASE_PATH=/resucraft/ npm run build
npm run preview
```

---

## โครงสร้างโปรเจกต์

```text
resucraft/
├── .github/workflows/
│   ├── ci.yml                         # ตรวจสอบ lint, typecheck, test และ build อัตโนมัติ
│   └── deploy.yml                     # Build และ Deploy ขึ้น GitHub Pages เมื่อ merge เข้า main
├── docs/
│   ├── assets/
│   │   ├── resucraft-logo.svg         # โลโก้ SVG ของ ResuCraft
│   │   ├── resucraft-banner.svg       # แบนเนอร์ SVG สำหรับเอกสาร
│   │   ├── preview-studio-dark.png    # ตัวอย่างหน้าเว็บ (ธีมมืด / EN)
│   │   ├── preview-studio-light-th.png# ตัวอย่างหน้าเว็บ (ธีมสว่าง / TH)
│   │   ├── sample-a4-modern-slate-en.png
│   │   ├── sample-a4-tech-emerald-th.png
│   │   ├── sample-a4-ats-classic-en.png
│   │   └── sample-a4-executive-grid-th.png
│   └── samples/
│       ├── sample-en.resume.json      # ไฟล์เรซูเม่ตัวอย่างภาษาอังกฤษพร้อมนำเข้า
│       └── sample-th.resume.json      # ไฟล์เรซูเม่ตัวอย่างภาษาไทยพร้อมนำเข้า
├── public/
│   └── favicon.svg                    # ไอคอนโลโก้ ResuCraft
├── src/
│   ├── components/
│   │   ├── editor/                    # แท็บแก้ไขข้อมูลทั้ง 7 หมวด
│   │   ├── ui/                        # Modal และ Toast Notification
│   │   ├── BrandLogo.tsx              # คอมโพเนนต์โลโก้ SVG
│   │   ├── EditorPanel.tsx
│   │   ├── Navbar.tsx
│   │   └── PreviewPanel.tsx
│   ├── data/presets.ts                # ข้อมูลตัวอย่างสมมติภาษาอังกฤษ/ไทย และหน้าเปล่า
│   ├── hooks/useA4AutoFit.ts          # ระบบปรับสเกลหน้ากระดาษ A4 อัตโนมัติ
│   ├── i18n/translations.ts           # คำแปล UI และหัวข้อเรซูเม่ EN/TH
│   ├── schemas/resumeSchema.ts        # Zod v4 Schema กลางและ TypeScript Types
│   ├── store/useResumeStore.ts        # State จัดการหลายเรซูเม่บน localStorage
│   ├── styles/                        # ธีม Dark/Light และ Print CSS ขนาด A4
│   ├── templates/                     # เทมเพลตเรซูเม่ 6 แบบ
│   ├── utils/                         # Export PNG/PDF, บีบอัดรูป, ชื่อไฟล์ และ Import/Export JSON
│   └── __tests__/                     # ชุดทดสอบอัตโนมัติด้วย Vitest
├── README.md                          # เอกสารภาษาอังกฤษ
├── README.th.md                       # เอกสารภาษาไทย
├── index.html
└── vite.config.ts
```

---

## ขั้นตอน CI/CD และ GitHub Pages

1. พัฒนาและทดสอบฟีเจอร์ทั้งหมดบน branch `dev`
2. เมื่อ push ขึ้น `dev` หรือเปิด Pull Request เข้า `main` ระบบ **CI** จะรัน `lint`, `typecheck`, `test` และ `build` อัตโนมัติ
3. เมื่อ merge เข้า `main` ระบบ **Deploy to GitHub Pages** จะ Build ด้วย `VITE_BASE_PATH=/resucraft/` และเผยแพร่ขึ้นเว็บจริงที่ **`https://engasnm111.github.io/resucraft/`**

---

## ความเป็นส่วนตัว

ข้อมูลตัวอย่างทั้งหมดเป็นข้อมูลสมมติ ข้อมูลจริงและรูปโปรไฟล์ที่คุณใส่จะถูกประมวลผลภายในเบราว์เซอร์ของคุณเท่านั้น ไม่มีการอัปโหลดไปยังเซิร์ฟเวอร์ใด ๆ

## สัญญาอนุญาต

MIT License
