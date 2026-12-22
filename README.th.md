[English](./README.md) | **ภาษาไทย**

<p align="center">
  <img src="./docs/assets/resucraft-banner.svg" alt="ResuCraft — สตูดิโอสร้างเรซูเม่ A4 เน้นความเป็นส่วนตัว" width="100%" />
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

---

## จุดเด่นของ ResuCraft

- **ไม่มีฐานข้อมูล ไม่ส่งข้อมูลออกเซิร์ฟเวอร์:** เรซูเม่และรูปภาพของคุณถูกเก็บไว้เฉพาะใน `localStorage` ของเบราว์เซอร์บนเครื่องคุณเองเท่านั้น
- **ไฟล์พกพา `.resume.json`:** สำรองข้อมูลทั้งหมด (รวมรูปโปรไฟล์ที่บีบอัดแล้ว ขนาดฟอนต์ และระยะห่าง) เป็นไฟล์เดียวเพื่อนำกลับมาแก้ไขต่อบนเครื่องไหนก็ได้ หรือลากไฟล์วางบนหน้าเว็บเพื่อนำเข้าทันที รองรับการแปลงไฟล์เรซูเม่รูปแบบเก่า (v1) อัตโนมัติ
- **จัดการหลายเรซูเม่ในเครื่องเดียว:** สร้างจากหน้าเปล่าหรือตัวอย่างภาษาไทย/อังกฤษ เปลี่ยนชื่อ คัดลอก ลบ และล้างข้อมูลทั้งหมดได้
- **ระบบ A4 Auto-Fit แบบเรียลไทม์:** คำนวณย่อสเกลหน้ากระดาษ `794 × 1123 px` อัตโนมัติให้พอดี 1 หน้า A4 เสมอ
- **ส่งออกเอกสารได้ 3 รูปแบบจากฝั่งเบราว์เซอร์:**
  - **PNG (3x DPI):** ภาพคมชัดขนาด `2382 × 3369 px` ด้วย `modern-screenshot` รองรับฟอนต์ไทย สระ และวรรณยุกต์ตรงกับหน้า Preview
  - **PDF (ดาวน์โหลดทันที):** สร้างไฟล์ A4 PDF ความละเอียดสูงในคลิกเดียวด้วย `jsPDF`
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
│   ├── ci.yml                 # ตรวจสอบ lint, typecheck, test และ build อัตโนมัติ
│   └── deploy.yml             # Build และ Deploy ขึ้น GitHub Pages เมื่อ merge เข้า main
├── docs/assets/
│   └── resucraft-banner.svg   # แบนเนอร์โลโก้ SVG สำหรับเอกสาร
├── public/
│   └── favicon.svg            # ไอคอนโลโก้ ResuCraft
├── src/
│   ├── components/
│   │   ├── editor/            # แท็บแก้ไขข้อมูลทั้ง 7 หมวด
│   │   ├── ui/                # Modal และ Toast Notification
│   │   ├── BrandLogo.tsx      # คอมโพเนนต์โลโก้ SVG
│   │   ├── EditorPanel.tsx
│   │   ├── Navbar.tsx
│   │   └── PreviewPanel.tsx
│   ├── data/presets.ts        # ข้อมูลตัวอย่างสมมติภาษาอังกฤษ/ไทย และหน้าเปล่า
│   ├── hooks/useA4AutoFit.ts  # ระบบปรับสเกลหน้ากระดาษ A4 อัตโนมัติ
│   ├── i18n/translations.ts   # คำแปล UI และหัวข้อเรซูเม่ EN/TH
│   ├── schemas/resumeSchema.ts# Zod v4 Schema กลางและ TypeScript Types
│   ├── store/useResumeStore.ts# State จัดการหลายเรซูเม่บน localStorage
│   ├── styles/                # ธีม Dark/Light และ Print CSS ขนาด A4
│   ├── templates/             # เทมเพลตเรซูเม่ 6 แบบ
│   ├── utils/                 # Export PNG/PDF, บีบอัดรูป, ชื่อไฟล์ และ Import/Export JSON
│   └── __tests__/             # ชุดทดสอบอัตโนมัติด้วย Vitest
├── README.md                  # เอกสารภาษาอังกฤษ
├── README.th.md               # เอกสารภาษาไทย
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
