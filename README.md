# 📄 Antigravity Resume Builder

A professional, pixel-perfect online resume builder with high-resolution **PDF** and **PNG** export rendered server-side via Puppeteer (Headless Chrome).

---

## ✨ Key Features

*   **A4 Auto-Fit Engine**: Automatically measures the A4 canvas (794×1123 px) and scales typography and spacing so the entire resume fits perfectly on a single page — no text clipped, no overflow, every time.
*   **Dynamic Customization**: Adjust the accent color, margins (Compact / Normal / Spacious), font size (Small / Medium / Large), and popular Thai & English font families such as Prompt, Sarabun, Noto Sans Thai, Inter, Lora, and Playfair Display.
*   **Fully Functional Resume API**: Create, save, delete, and duplicate resumes (including automatic profile-image copying).
*   **High-Resolution Server-side Export**: Export to **A4 PDF** or **PNG at 2x DPI scale** using Puppeteer (headless browser), so the exported document matches the on-screen preview 100%.
*   **Profile Image Upload**: Upload and manage profile images through Multer middleware (JPG, PNG, GIF, WEBP — max 5 MB).

---

## 🛠️ Tech Stack

### Frontend
*   **HTML5 & Vanilla JavaScript** (structure and client-side logic)
*   **Tailwind CSS** (modern, responsive UI)
*   **FontAwesome Icons** (icons)
*   **SweetAlert2** (beautiful pop-up notifications)

### Backend
*   **Node.js & Express** (server & RESTful API)
*   **Multer** (file uploads)
*   **Puppeteer** (headless browser rendering for PDF/PNG export)
*   **SQLite3** (local database storing resumes and image paths)

---

## ⚙️ Setup & Installation

### 1. Prerequisites
*   [Node.js](https://nodejs.org/) (v16 or later)
*   [Google Chrome](https://www.google.com/chrome/) (the server uses an installed Chrome on Windows automatically for speed; otherwise Puppeteer will use its bundled Chromium)

### 2. Install Dependencies
Open a terminal in the project folder and run:
```bash
npm install
```

### 3. Run the Server
```bash
npm run dev
# or
npm start
```
The server runs at [http://localhost:3000](http://localhost:3000).

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| **GET** | `/api/resumes` | List all saved resumes |
| **GET** | `/api/resumes/:id` | Fetch the full JSON data of a resume |
| **POST** | `/api/resumes` | Create a new resume or update an existing one |
| **DELETE** | `/api/resumes/:id` | Delete a resume |
| **POST** | `/api/resumes/:id/duplicate` | Duplicate a resume (clones the profile image too) |
| **POST** | `/api/resumes/upload-image` | Upload a new profile image (max 5 MB) |
| **GET** | `/api/resumes/:id/export?format=pdf` | Export the resume as an **A4 PDF** |
| **GET** | `/api/resumes/:id/export?format=png` | Export the resume as a **PNG image (2x DPI scale)** |

---

## 📂 Project Structure

```text
resume/
├── public/                 # Static assets served by Express
│   ├── js/
│   │   └── resume-renderer.js # Core A4 rendering & auto-fit engine
│   ├── export-preview.html    # Preview page Puppeteer captures for PDF/PNG export
│   ├── uploads/               # Uploaded profile images
│   └── index.html             # Main resume builder interface
├── uploads/                # Legacy root uploads (migrated to public/uploads on startup)
├── .gitignore              # Git ignore rules
├── example.html            # Standalone example resume
├── package.json            # Project metadata & scripts
├── resume_builder.db       # SQLite3 database (auto-created)
└── server.js               # Express server & REST API
```

---

## 📄 License

This project was built to make pixel-perfect resume creation fast and easy.
