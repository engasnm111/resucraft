# 📄 Antigravity Resume Builder

ระบบสร้างและอัปเดตเรซูเม่แบบเรียลไทม์ (Real-time Online Resume Builder) ที่ออกแบบมาเพื่อความแม่นยำระดับพิกเซล (**Pixel-Perfect A4**) พร้อมระบบส่งออกไฟล์ **PDF (A4)** และ **รูปภาพ PNG คมชัดสูง (2x DPI Scale)** ผ่านเอนจินเรนเดอร์ฝั่งเซิร์ฟเวอร์ด้วย Puppeteer (Headless Chrome) และรองรับภาษาไทย/Unicode แบบ 100%

---

## ✨ จุดเด่นและฟีเจอร์หลัก (Key Features)

*   **A4 Auto-Fit Engine**: คำนวณและปรับขนาดฟอนต์/ระยะห่างโดยอัตโนมัติบนผืนผ้าใบ A4 (794×1123 px) ทำให้เนื้อหาทุกส่วนพอดีหน้ากระดาษเสมอ ไม่ล้น และไม่ถูกตัดตก
*   **รองรับภาษาไทยและ Unicode เต็มรูปแบบ**: ส่งออกชื่อไฟล์ภาษาไทย (เช่น `มีน.pdf`, `มีน.png`) ได้ถูกต้องตามมาตรฐาน RFC 5987 / RFC 6266 ปราศจากปัญหา Invalid Character Header Error (500)
*   **Responsive Workspace Layout**: ป้องกันแถบเมนูแท็บ (Tabs Header) และทูลบาร์ถูกบีบอัดหรือโดนบัง (`shrink-0` & `min-h-0` flexbox fix) แม้เปิดใช้งานในหน้าจอขนาดเล็กหรือขณะเปิด DevTools
*   **Dynamic Customization & Multiple Templates**:
    *   เลือกเทมเพลตเรซูเม่ยอดนิยม (Modern Slate, Ivory Minimalist, Tech Emerald, Creative Lavender)
    *   ปรับเปลี่ยนสี Accent Color, ขอบกระดาษ (Margins), ขนาดตัวอักษร และเลือกฟอนต์สวยงามทั้งไทยและสากล เช่น Prompt, Sarabun, Noto Sans Thai, Inter, Lora, Playfair Display
*   **ระบบจัดการโปรไฟล์เรซูเม่ (Resume Management API)**: สร้างใหม่, บันทึกอัตโนมัติ (Auto-save), เปลี่ยนชื่อ, คัดลอก (Duplicate) พร้อมโคลนรูปโปรไฟล์ และลบเรซูเม่
*   **อัปโหลดและปรับขนาดรูปภาพโปรไฟล์ (Adjustable Profile Picture)**:
    *   อัปโหลดรูปภาพผ่าน Multer รองรับ JPG, PNG, GIF, WEBP สูงสุด 5 MB
    *   มีปุ่ม **เพิ่ม (+) / ลด (-) ขนาดรูปภาพ** พร้อมแสดงขนาดพิกเซลแบบเรียลไทม์ และปุ่มรีเซ็ตค่าเริ่มต้น ช่วยแก้ปัญหารูปขนาดเล็กเกินไปในเทมเพลตต่างๆ
*   **Server-Side Export Engine**: เรนเดอร์เอกสารผ่าน Headless Chrome ฝั่งเซิร์ฟเวอร์ ให้ผลลัพธ์ไฟล์ PDF และ PNG ตรงกับหน้าจอ Live Preview แบบ 1:1

---

## 🛠️ เทคโนโลยีที่ใช้ (Tech Stack)

### Frontend
*   **HTML5 & Vanilla JavaScript**: สถาปัตยกรรมไร้เฟรมเวิร์ก โหลดเร็ว ทำงานแบบเรียลไทม์
*   **Tailwind CSS**: ตกแต่ง UI ทันสมัย สไตล์ Dark Theme
*   **FontAwesome Icons**: ไอคอนสำหรับส่วนต่างๆ ของเรซูเม่
*   **SweetAlert2**: กล่องแจ้งเตือนและการยืนยันที่สวยงาม

### Backend
*   **Node.js & Express**: เซิร์ฟเวอร์ API สถาปัตยกรรม RESTful
*   **Puppeteer**: ควบคุม Headless Chrome สำหรับพิมพ์ PDF และถ่ายภาพ PNG ความละเอียดสูง
*   **Multer**: มิดเดิลแวร์สำหรับรับและตรวจสอบไฟล์รูปภาพ
*   **SQLite3**: ฐานข้อมูลแบบไฟล์สำหรับบันทึกเรซูเม่

---

## ⚙️ การติดตั้งและการตั้งค่า (Setup & Installation)

### 1. ความต้องการของระบบ (Prerequisites)
*   **Node.js** (เวอร์ชัน 18 ขึ้นไป แนะนำ v20 หรือ v24)
*   **Google Chrome / Chromium**: แนะนำให้ติดตั้ง Google Chrome หรือ Microsoft Edge ในเครื่องเพื่อความเร็วในการเรนเดอร์ (หากไม่มี ระบบจะใช้ Chromium ภายใน Puppeteer)

### 2. ติดตั้ง Dependencies
เปิดเทอร์มินัลในโฟลเดอร์โปรเจกต์แล้วรันคำสั่ง:
```bash
npm install
```

### 3. กำหนดค่า Environment Variables (.env)
คัดลอกไฟล์ `.env.example` เป็น `.env`:
```bash
cp .env.example .env
# สำหรับ Windows PowerShell:
# Copy-Item .env.example .env
```

แก้ไขค่าในไฟล์ `.env` ตามต้องการ:
```env
# พอร์ตของเซิร์ฟเวอร์ (ค่าเริ่มต้น: 3000)
PORT=3000

# พาร์ทของฐานข้อมูล SQLite (ไม่ระบุจะใช้ ./resume_builder.db)
DATABASE_PATH=./resume_builder.db

# ระบุ Path ไปยัง Chrome หรือ Chromium executable (ตัวเลือกเสริม)
# หากไม่ระบุ ระบบจะค้นหา Path มาตรฐานบน Windows/Linux/macOS ให้อัตโนมัติ
# ตัวอย่างสำหรับ Windows:
PUPPETEER_EXECUTABLE_PATH=C:\Program Files\Google\Chrome\Application\chrome.exe
# ตัวอย่างสำหรับ Linux / Docker:
# PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium
```

### 4. รันเซิร์ฟเวอร์ (Run Server)
```bash
# เริ่มต้นเซิร์ฟเวอร์
npm start

# หรือโหมด Development
npm run dev
```
เข้าใช้งานผ่านเว็บเบราว์เซอร์ที่: **[http://localhost:3000](http://localhost:3000)**

---

## 🌐 รายการ API Endpoints

| Method | Endpoint | Description | Query / Body |
|---|---|---|---|
| **GET** | `/api/resumes` | ดึงรายชื่อเรซูเม่ทั้งหมด | - |
| **GET** | `/api/resumes/:id` | ดึงข้อมูลเรซูเม่แบบละเอียดตาม ID | `id`: หมายเลขเรซูเม่ |
| **POST** | `/api/resumes` | สร้างหรืออัปเดตข้อมูลเรซูเม่ | `{ id?, title, resume_data, profile_image? }` |
| **DELETE** | `/api/resumes/:id` | ลบเรซูเม่ตาม ID | `id`: หมายเลขเรซูเม่ |
| **POST** | `/api/resumes/:id/duplicate` | คัดลอกเรซูเม่และโคลนรูปโปรไฟล์ | `id`: หมายเลขเรซูเม่ต้นฉบับ |
| **POST** | `/api/resumes/upload-image` | อัปโหลดรูปภาพโปรไฟล์ (Multipart Form) | `profile_image`: ไฟล์รูปภาพ (สูงสุด 5MB) |
| **GET** | `/api/resumes/:id/export?format=pdf` | ส่งออกเรซูเม่เป็นเอกสาร **A4 PDF** | `format=pdf` (รองรับชื่อไฟล์ภาษาไทย) |
| **GET** | `/api/resumes/:id/export?format=png` | ส่งออกเรซูเม่เป็นรูปภาพ **PNG (2x DPI)** | `format=png` (รองรับชื่อไฟล์ภาษาไทย) |

---

## 📂 โครงสร้างไดเรกทอรี (Project Structure)

```text
resume/
├── .env.example            # ตัวอย่างการกำหนดค่า Environment Variables
├── .gitignore              # การตั้งค่าไม่นำไฟล์ชั่วคราวและ .env ขึ้น Git
├── package.json            # กำหนด Scripts และ Dependencies ของโปรเจกต์
├── README.md               # เอกสารคู่มือการติดตั้งและการใช้งาน
├── resume_builder.db       # ไฟล์ฐานข้อมูล SQLite3
├── server.js               # เซิร์ฟเวอร์ Express, การเชื่อมต่อ DB และ Puppeteer Export
├── public/                 # ไฟล์ Static Client-Side ทั้งหมด
│   ├── index.html          # หน้าจอ Workspace หลักและฟอร์มแก้ไขเรซูเม่
│   ├── export-preview.html # หน้าเว็บเฉพาะสำหรับ Puppeteer เรนเดอร์เพื่อ Export
│   ├── js/
│   │   └── resume-renderer.js # เอนจินคำนวณ A4 Auto-fit และจัดวาง Layout
│   └── uploads/            # ที่จัดเก็บรูปภาพโปรไฟล์ที่อัปโหลด
```

---

## ☁️ การเชื่อมต่อคลาวด์และ Docker Microservice (Optional)

หากต้องการนำไปรันบนระบบ Cloud / Docker หรือใช้งานร่วมกับ Microservice ภายนอก (เช่น [engasnm111/pdf-converter](https://huggingface.co/spaces/engasnm111/pdf-converter)):
*   ติดตั้ง Chromium ใน Container (`apt-get install -y chromium`)
*   ตั้งค่า `PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium` ใน Environment Variables
*   เซิร์ฟเวอร์จะเรียกใช้ Chromium ของระบบปฏิบัติการโดยอัตโนมัติ

---

## 📄 License
MIT License
