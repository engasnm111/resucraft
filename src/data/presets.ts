import {
  DEFAULT_VISIBILITY,
  type AppLanguage,
  type ResumeDocument,
} from '../schemas/resumeSchema';

export function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function createSampleEnglishResume(): ResumeDocument {
  return {
    id: createId(),
    title: 'Sample Candidate — Product Engineer',
    updatedAt: new Date().toISOString(),
    personal: {
      name: 'Sample Candidate',
      jobTitle: 'Senior Product Engineer',
      summary:
        'Product-focused software engineer with 6+ years building accessible, high-throughput web applications in TypeScript, React, and Go. Experienced in leading frontend architecture, designing local-first tools, and shipping measurable performance improvements across B2B developer platforms.',
      profileImage: null,
      contact: {
        phone: '+1 (555) 014-8920',
        email: 'sample.candidate@example.com',
        address: 'San Francisco, CA',
        linkedin: 'linkedin.com/in/sample-candidate-demo',
        website: 'sample-candidate.example.com',
      },
    },
    experience: [
      {
        id: createId(),
        jobTitle: 'Senior Product Engineer',
        company: 'Northwind Cloud Tools',
        period: 'May 2023 - Present',
        details: [
          'Architected a real-time workspace canvas in React 19 and TypeScript used daily by engineering teams.',
          'Reduced initial bundle payload by 42% by introducing route-level code splitting and removing legacy chart dependencies.',
          'Mentored four engineers on schema-driven validation, automated testing with Vitest, and accessible UI semantics.',
        ],
      },
      {
        id: createId(),
        jobTitle: 'Full Stack Software Engineer',
        company: 'Harbor Logistics Systems',
        period: 'Mar 2020 - Apr 2023',
        details: [
          'Built fleet scheduling dashboards and REST APIs with Node.js, PostgreSQL, and Tailwind CSS.',
          'Designed offline-capable dispatch forms with JSON snapshot import/export for field operations.',
          'Automated CI/CD pipelines on GitHub Actions with strict linting, typechecking, and regression suites.',
        ],
      },
    ],
    education: [
      {
        id: createId(),
        degree: 'B.Sc. in Computer Science',
        institution: 'Pacific State University',
        period: '2016 - 2020',
        gpax: '3.74 (Cum Laude)',
      },
    ],
    skills: [
      {
        id: createId(),
        category: 'Languages',
        items: 'TypeScript, JavaScript, Go, SQL, HTML, CSS',
      },
      {
        id: createId(),
        category: 'Frameworks',
        items: 'React, Vite, Next.js, Tailwind CSS, Node.js, Express',
      },
      {
        id: createId(),
        category: 'Tooling & Cloud',
        items: 'GitHub Actions, Docker, PostgreSQL, Vitest, Playwright',
      },
    ],
    projects: [
      {
        id: createId(),
        name: 'ResuCraft Studio',
        role: 'Creator',
        period: '2026',
        url: 'github.com/example/resucraft',
        description:
          'Local-first A4 resume builder featuring Zod schema validation, 6 templates, and client-side PNG/PDF export.',
      },
    ],
    certifications: [
      {
        id: createId(),
        name: 'Certified Cloud Developer Associate',
        issuer: 'Open Cloud Institute',
        year: '2024',
      },
    ],
    languages: [
      {
        id: createId(),
        name: 'English',
        proficiency: 'Native',
      },
      {
        id: createId(),
        name: 'Spanish',
        proficiency: 'Conversational',
      },
    ],
    visibility: { ...DEFAULT_VISIBILITY },
    styling: {
      template: 'modern-slate',
      primaryColor: '#10b981',
      fontFamily: 'Inter',
      fontSize: 'medium',
      margins: 'normal',
      sectionLanguage: 'en',
      customSizes: {},
      customGaps: {},
    },
  };
}

export function createSampleThaiResume(): ResumeDocument {
  return {
    id: createId(),
    title: 'ตัวอย่าง นามสมมติ — Full Stack Developer',
    updatedAt: new Date().toISOString(),
    personal: {
      name: 'ตัวอย่าง นามสมมติ',
      jobTitle: 'Senior Full Stack Developer',
      summary:
        'นักพัฒนาซอฟต์แวร์ Full Stack ที่มีประสบการณ์มากกว่า 5 ปีในการออกแบบและพัฒนาเว็บแอปพลิเคชันรองรับผู้ใช้จำนวนมาก เชี่ยวชาญ TypeScript, React, Node.js และ PostgreSQL ให้ความสำคัญกับคุณภาพโค้ด ประสิทธิภาพ และการออกแบบประสบการณ์ผู้ใช้ที่ใช้งานได้จริง',
      profileImage: null,
      contact: {
        phone: '080-000-0192',
        email: 'sample.th@example.com',
        address: 'กรุงเทพมหานคร ประเทศไทย',
        linkedin: 'linkedin.com/in/sample-th-demo',
        website: 'sample-th.example.com',
      },
    },
    experience: [
      {
        id: createId(),
        jobTitle: 'Senior Full Stack Developer',
        company: 'บริษัท ไทยคลาวด์ โซลูชันส์ จำกัด (ตัวอย่าง)',
        period: 'มิ.ย. 2023 - ปัจจุบัน',
        details: [
          'ออกแบบและพัฒนาระบบจัดการงานภายในองค์กรด้วย React, TypeScript และ Tailwind CSS รองรับภาษาไทยและอังกฤษ',
          'ปรับปรุงประสิทธิภาพการโหลดหน้าเว็บและการส่งออกเอกสาร PDF/PNG ฝั่งเบราว์เซอร์ ช่วยลดภาระเซิร์ฟเวอร์',
          'วางมาตรฐาน CI/CD บน GitHub Actions พร้อมชุดทดสอบอัตโนมัติและระบบตรวจสอบ Type Safety',
        ],
      },
      {
        id: createId(),
        jobTitle: 'Software Engineer',
        company: 'บริษัท สยามดิจิทัล ลอจิสติกส์ จำกัด (ตัวอย่าง)',
        period: 'เม.ย. 2020 - พ.ค. 2023',
        details: [
          'พัฒนาระบบติดตามสถานะการขนส่งและแดชบอร์ดรายงานแบบเรียลไทม์ด้วย Node.js และ MongoDB',
          'ออกแบบ API และระบบนำเข้า/ส่งออกไฟล์ข้อมูลสำรอง JSON ที่ตรวจสอบความถูกต้องก่อนบันทึก',
        ],
      },
    ],
    education: [
      {
        id: createId(),
        degree: 'วท.บ. วิทยาการคอมพิวเตอร์',
        institution: 'มหาวิทยาลัยตัวอย่างแห่งประเทศไทย',
        period: '2016 - 2020',
        gpax: '3.56 (เกียรตินิยมอันดับ 2)',
      },
    ],
    skills: [
      {
        id: createId(),
        category: 'ภาษาโปรแกรม',
        items: 'TypeScript, JavaScript, Python, SQL, HTML, CSS',
      },
      {
        id: createId(),
        category: 'เฟรมเวิร์ก',
        items: 'React, Vite, Next.js, Node.js, Express, Tailwind CSS',
      },
      {
        id: createId(),
        category: 'เครื่องมือและคลาวด์',
        items: 'GitHub Actions, Docker, PostgreSQL, Vitest, Figma',
      },
    ],
    projects: [
      {
        id: createId(),
        name: 'ResuCraft Resume Studio',
        role: 'ผู้พัฒนา',
        period: '2026',
        url: 'github.com/example/resucraft',
        description:
          'เว็บสร้างเรซูเม่ A4 ที่ทำงานบนเบราว์เซอร์ 100% ไม่เก็บฐานข้อมูล พร้อมส่งออก PNG/PDF และไฟล์สำรอง .resume.json',
      },
    ],
    certifications: [
      {
        id: createId(),
        name: 'Web Accessibility & Performance Specialist',
        issuer: 'Thai Web Guild (Example)',
        year: '2024',
      },
    ],
    languages: [
      {
        id: createId(),
        name: 'ภาษาไทย',
        proficiency: 'ภาษาแม่',
      },
      {
        id: createId(),
        name: 'ภาษาอังกฤษ',
        proficiency: 'ระดับดี (สื่อสารและอ่านเขียนเอกสารเทคนิค)',
      },
    ],
    visibility: { ...DEFAULT_VISIBILITY },
    styling: {
      template: 'tech-emerald',
      primaryColor: '#10b981',
      fontFamily: 'Prompt',
      fontSize: 'medium',
      margins: 'normal',
      sectionLanguage: 'th',
      customSizes: {},
      customGaps: {},
    },
  };
}

export function createBlankResume(title: string, lang: AppLanguage): ResumeDocument {
  return {
    id: createId(),
    title: title.trim() || (lang === 'th' ? 'เรซูเม่ไม่มีชื่อ' : 'Untitled Resume'),
    updatedAt: new Date().toISOString(),
    personal: {
      name: '',
      jobTitle: '',
      summary: '',
      profileImage: null,
      contact: {
        phone: '',
        email: '',
        address: '',
        linkedin: '',
        website: '',
      },
    },
    experience: [],
    education: [],
    skills: [],
    projects: [],
    certifications: [],
    languages: [],
    visibility: { ...DEFAULT_VISIBILITY },
    styling: {
      template: 'modern-slate',
      primaryColor: '#10b981',
      fontFamily: lang === 'th' ? 'Prompt' : 'Inter',
      fontSize: 'medium',
      margins: 'normal',
      sectionLanguage: lang,
      customSizes: {},
      customGaps: {},
    },
  };
}
