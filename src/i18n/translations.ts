import type { AppLanguage, CustomGaps, CustomSizes } from '../schemas/resumeSchema';

export interface ResumeHeadings {
  contact: string;
  links: string;
  summary: string;
  experience: string;
  education: string;
  skills: string;
  projects: string;
  certifications: string;
  languages: string;
  phone: string;
  email: string;
  address: string;
  linkedin: string;
  website: string;
  gpax: string;
}

export const RESUME_HEADINGS: Record<AppLanguage, ResumeHeadings> = {
  en: {
    contact: 'Contact',
    links: 'Links',
    summary: 'Professional Summary',
    experience: 'Work Experience',
    education: 'Education',
    skills: 'Skills',
    projects: 'Projects',
    certifications: 'Certifications',
    languages: 'Languages',
    phone: 'Phone',
    email: 'Email',
    address: 'Address',
    linkedin: 'LinkedIn',
    website: 'Website',
    gpax: 'GPAX',
  },
  th: {
    contact: 'ข้อมูลติดต่อ',
    links: 'ลิงก์ที่เกี่ยวข้อง',
    summary: 'ประวัติโดยย่อ',
    experience: 'ประสบการณ์ทำงาน',
    education: 'การศึกษา',
    skills: 'ทักษะความสามารถ',
    projects: 'ผลงานและโปรเจกต์',
    certifications: 'ใบรับรองและการอบรม',
    languages: 'ภาษา',
    phone: 'โทรศัพท์',
    email: 'อีเมล',
    address: 'ที่อยู่',
    linkedin: 'LinkedIn',
    website: 'เว็บไซต์',
    gpax: 'เกรดเฉลี่ย',
  },
};

export interface UiDictionary {
  brandSubtitle: string;
  localOnlyBadge: string;
  resumeSelectorLabel: string;
  actionsMenu: string;
  newResume: string;
  newBlank: string;
  newSampleEn: string;
  newSampleTh: string;
  rename: string;
  duplicate: string;
  delete: string;
  importJson: string;
  exportJson: string;
  clearAllData: string;
  switchToLight: string;
  switchToDark: string;
  switchLangLabel: string;
  mobileEditor: string;
  mobilePreview: string;
  savedLocally: string;
  storageErrorPrefix: string;
  tabs: {
    general: string;
    contact: string;
    experience: string;
    education: string;
    skills: string;
    extras: string;
    design: string;
  };
  visibility: {
    show: string;
    hide: string;
    showSection: string;
    hideSection: string;
  };
  common: {
    addItem: string;
    addBullet: string;
    remove: string;
    moveUp: string;
    moveDown: string;
    cancel: string;
    confirm: string;
    save: string;
    close: string;
    reset: string;
    resetDefaults: string;
  };
  general: {
    heading: string;
    photoTitle: string;
    photoHint: string;
    uploadPhoto: string;
    removePhoto: string;
    photoSize: string;
    nameLabel: string;
    namePlaceholder: string;
    jobTitleLabel: string;
    jobTitlePlaceholder: string;
    summaryLabel: string;
    summaryPlaceholder: string;
    photoProcessingError: string;
  };
  contact: {
    heading: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    linkedinLabel: string;
    linkedinPlaceholder: string;
    websiteLabel: string;
    websitePlaceholder: string;
    addressLabel: string;
    addressPlaceholder: string;
  };
  experience: {
    heading: string;
    itemLabel: string;
    emptyTitle: string;
    emptyDesc: string;
    jobTitleLabel: string;
    jobTitlePlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    periodLabel: string;
    periodPlaceholder: string;
    detailsLabel: string;
    detailPlaceholder: string;
  };
  education: {
    heading: string;
    itemLabel: string;
    emptyTitle: string;
    emptyDesc: string;
    degreeLabel: string;
    degreePlaceholder: string;
    institutionLabel: string;
    institutionPlaceholder: string;
    periodLabel: string;
    periodPlaceholder: string;
    gpaxLabel: string;
    gpaxPlaceholder: string;
  };
  skills: {
    heading: string;
    emptyTitle: string;
    emptyDesc: string;
    categoryLabel: string;
    categoryPlaceholder: string;
    itemsLabel: string;
    itemsPlaceholder: string;
  };
  extras: {
    heading: string;
    projectsTitle: string;
    projectsEmpty: string;
    projectName: string;
    projectNamePlaceholder: string;
    projectRole: string;
    projectRolePlaceholder: string;
    projectPeriod: string;
    projectPeriodPlaceholder: string;
    projectUrl: string;
    projectUrlPlaceholder: string;
    projectDesc: string;
    projectDescPlaceholder: string;
    certsTitle: string;
    certsEmpty: string;
    certName: string;
    certNamePlaceholder: string;
    certIssuer: string;
    certIssuerPlaceholder: string;
    certYear: string;
    certYearPlaceholder: string;
    langsTitle: string;
    langsEmpty: string;
    langName: string;
    langNamePlaceholder: string;
    langProficiency: string;
    langProficiencyPlaceholder: string;
  };
  design: {
    templatesHeading: string;
    styleHeading: string;
    accentColor: string;
    headingLanguage: string;
    fontFamily: string;
    fontSize: string;
    margins: string;
    sizeOptions: { small: string; medium: string; large: string };
    marginOptions: { compact: string; normal: string; spacious: string };
    customSizesHeading: string;
    customSizesHint: string;
    customGapsHeading: string;
    customGapsHint: string;
    sizeLabels: Record<keyof CustomSizes, string>;
    gapLabels: Record<keyof CustomGaps, string>;
  };
  preview: {
    label: string;
    fitButton: string;
    zoomIn: string;
    zoomOut: string;
    autoFitBadge: string;
    exportPng: string;
    exportPdf: string;
    printVectorPdf: string;
    exportingPng: string;
    exportingPdf: string;
  };
  modals: {
    createTitle: string;
    createNameLabel: string;
    createNamePlaceholder: string;
    createPresetLabel: string;
    renameTitle: string;
    renameLabel: string;
    deleteTitle: string;
    deleteDesc: string;
    clearAllTitle: string;
    clearAllDesc: string;
  };
  toasts: {
    created: string;
    renamed: string;
    duplicated: string;
    deleted: string;
    cleared: string;
    exportedJson: string;
    importedJson: string;
    importedLegacy: string;
    importFailedJson: string;
    importFailedSchema: string;
    exportedPng: string;
    exportedPdf: string;
    exportFailed: string;
    photoUpdated: string;
    resetDone: string;
  };
  dropOverlay: {
    title: string;
    subtitle: string;
  };
}

export const UI_TEXT: Record<AppLanguage, UiDictionary> = {
  en: {
    brandSubtitle: 'Local A4 Resume Studio',
    localOnlyBadge: 'Browser only',
    resumeSelectorLabel: 'Active resume',
    actionsMenu: 'File & Actions',
    newResume: 'New resume',
    newBlank: 'Blank resume',
    newSampleEn: 'English sample',
    newSampleTh: 'Thai sample',
    rename: 'Rename',
    duplicate: 'Duplicate',
    delete: 'Delete',
    importJson: 'Import .resume.json',
    exportJson: 'Export .resume.json',
    clearAllData: 'Clear browser data',
    switchToLight: 'Switch to light theme',
    switchToDark: 'Switch to dark theme',
    switchLangLabel: 'Switch UI language',
    mobileEditor: 'Editor',
    mobilePreview: 'Preview',
    savedLocally: 'Saved locally',
    storageErrorPrefix: 'Browser storage full:',
    tabs: {
      general: 'General',
      contact: 'Contact',
      experience: 'Experience',
      education: 'Education',
      skills: 'Skills',
      extras: 'Extras',
      design: 'Design',
    },
    visibility: {
      show: 'Shown',
      hide: 'Hidden',
      showSection: 'Section shown',
      hideSection: 'Section hidden',
    },
    common: {
      addItem: 'Add item',
      addBullet: 'Add bullet',
      remove: 'Remove',
      moveUp: 'Move up',
      moveDown: 'Move down',
      cancel: 'Cancel',
      confirm: 'Confirm',
      save: 'Save',
      close: 'Close',
      reset: 'Reset',
      resetDefaults: 'Reset defaults',
    },
    general: {
      heading: 'Personal details & photo',
      photoTitle: 'Profile photo',
      photoHint: 'JPG, PNG, WEBP, or GIF. Resized to max 512px and stored privately in your browser.',
      uploadPhoto: 'Upload photo',
      removePhoto: 'Remove',
      photoSize: 'Photo size',
      nameLabel: 'Full name',
      namePlaceholder: 'Your Name',
      jobTitleLabel: 'Target role',
      jobTitlePlaceholder: 'e.g. Senior Product Engineer',
      summaryLabel: 'Professional summary',
      summaryPlaceholder: 'Summarize your experience, strengths, and career focus...',
      photoProcessingError: 'Could not process this image. Choose a valid JPG, PNG, or WEBP file.',
    },
    contact: {
      heading: 'Contact information',
      phoneLabel: 'Phone',
      phonePlaceholder: '+1 (555) 010-0000',
      emailLabel: 'Email',
      emailPlaceholder: 'you@example.com',
      linkedinLabel: 'LinkedIn',
      linkedinPlaceholder: 'linkedin.com/in/your-handle',
      websiteLabel: 'Website / Portfolio',
      websitePlaceholder: 'your-site.example.com',
      addressLabel: 'Location / Address',
      addressPlaceholder: 'City, Country',
    },
    experience: {
      heading: 'Work experience',
      itemLabel: 'Role',
      emptyTitle: 'No experience entries yet',
      emptyDesc: 'Add your latest role to display it on the A4 preview.',
      jobTitleLabel: 'Role title',
      jobTitlePlaceholder: 'e.g. Frontend Engineer',
      companyLabel: 'Company',
      companyPlaceholder: 'e.g. Northwind Labs',
      periodLabel: 'Period',
      periodPlaceholder: 'e.g. Jan 2023 - Present',
      detailsLabel: 'Highlights & responsibilities',
      detailPlaceholder: 'Describe measurable impact or key ownership...',
    },
    education: {
      heading: 'Education',
      itemLabel: 'Education',
      emptyTitle: 'No education entries yet',
      emptyDesc: 'Add degrees, diplomas, or relevant academic programs.',
      degreeLabel: 'Degree / Major',
      degreePlaceholder: 'e.g. B.Sc. Computer Science',
      institutionLabel: 'Institution',
      institutionPlaceholder: 'University or college name',
      periodLabel: 'Period',
      periodPlaceholder: 'e.g. 2018 - 2022',
      gpaxLabel: 'GPAX / Honors',
      gpaxPlaceholder: 'e.g. 3.65 (Honors)',
    },
    skills: {
      heading: 'Skills',
      emptyTitle: 'No skill groups yet',
      emptyDesc: 'Group your technical and domain skills separated by commas.',
      categoryLabel: 'Category',
      categoryPlaceholder: 'e.g. Languages',
      itemsLabel: 'Items (comma-separated)',
      itemsPlaceholder: 'TypeScript, React, Node.js, SQL',
    },
    extras: {
      heading: 'Optional sections',
      projectsTitle: 'Projects',
      projectsEmpty: 'No projects added. Hidden automatically until you add one.',
      projectName: 'Project name',
      projectNamePlaceholder: 'e.g. Open Ledger UI',
      projectRole: 'Role',
      projectRolePlaceholder: 'e.g. Creator & Maintainer',
      projectPeriod: 'Period',
      projectPeriodPlaceholder: 'e.g. 2025',
      projectUrl: 'Link',
      projectUrlPlaceholder: 'github.com/you/project',
      projectDesc: 'Description',
      projectDescPlaceholder: 'Brief summary of what you built and the outcome.',
      certsTitle: 'Certifications',
      certsEmpty: 'No certifications added.',
      certName: 'Certification name',
      certNamePlaceholder: 'e.g. AWS Solutions Architect',
      certIssuer: 'Issuer',
      certIssuerPlaceholder: 'e.g. Amazon Web Services',
      certYear: 'Year',
      certYearPlaceholder: 'e.g. 2025',
      langsTitle: 'Languages',
      langsEmpty: 'No languages added.',
      langName: 'Language',
      langNamePlaceholder: 'e.g. English',
      langProficiency: 'Proficiency',
      langProficiencyPlaceholder: 'e.g. Native / Fluent / B2',
    },
    design: {
      templatesHeading: 'Templates',
      styleHeading: 'Typography & colors',
      accentColor: 'Accent color',
      headingLanguage: 'Resume headings language',
      fontFamily: 'Font family',
      fontSize: 'Font size preset',
      margins: 'Page margins',
      sizeOptions: { small: 'Compact', medium: 'Balanced', large: 'Large' },
      marginOptions: { compact: 'Compact', normal: 'Normal', spacious: 'Spacious' },
      customSizesHeading: 'Fine-tune font sizes (px)',
      customSizesHint: 'Overrides apply per template. Change the preset above to reset.',
      customGapsHeading: 'Fine-tune spacing & gaps (px)',
      customGapsHint: 'Adjust vertical rhythm and sidebar padding for this template.',
      sizeLabels: {
        name: 'Candidate name',
        title: 'Target role',
        sectionHeading: 'Section headings',
        summaryBody: 'Summary body',
        contactLabel: 'Contact labels',
        contactValue: 'Contact values',
        expTitle: 'Experience role',
        expCompany: 'Company name',
        expPeriod: 'Experience dates',
        expDetails: 'Bullet details',
        expLineHeight: 'Bullet line height',
        eduDegree: 'Degree title',
        eduInst: 'Institution',
        eduPeriod: 'Education dates',
        skillCat: 'Skill category',
        skillItems: 'Skill items',
      },
      gapLabels: {
        mainSection: 'Main section gap',
        sidebarSection: 'Sidebar section gap',
        expItem: 'Experience item gap',
        eduItem: 'Education item gap',
        skillItem: 'Skill group gap',
        contactItem: 'Contact item gap',
        sidebarPadding: 'Sidebar padding',
      },
    },
    preview: {
      label: 'A4 Preview',
      fitButton: 'Fit',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      autoFitBadge: 'Auto-fit',
      exportPng: 'PNG (3x)',
      exportPdf: 'PDF',
      printVectorPdf: 'Print / Vector PDF',
      exportingPng: 'Rendering PNG...',
      exportingPdf: 'Building PDF...',
    },
    modals: {
      createTitle: 'Create resume',
      createNameLabel: 'Resume title',
      createNamePlaceholder: 'e.g. Frontend Role 2026',
      createPresetLabel: 'Starting point',
      renameTitle: 'Rename resume',
      renameLabel: 'New title',
      deleteTitle: 'Delete resume?',
      deleteDesc: 'This removes the resume from your browser storage. Export a .resume.json backup first if you may need it later.',
      clearAllTitle: 'Clear all browser data?',
      clearAllDesc: 'All saved resumes in this browser will be erased and replaced with the starter samples.',
    },
    toasts: {
      created: 'Resume created',
      renamed: 'Resume renamed',
      duplicated: 'Resume duplicated',
      deleted: 'Resume deleted',
      cleared: 'Browser data cleared',
      exportedJson: 'Exported .resume.json file',
      importedJson: 'Imported resume from file',
      importedLegacy: 'Imported and migrated legacy v1 resume',
      importFailedJson: 'File is not valid JSON',
      importFailedSchema: 'File does not match a valid resume format',
      exportedPng: 'PNG downloaded (3x A4)',
      exportedPdf: 'PDF downloaded',
      exportFailed: 'Export failed. Please try again.',
      photoUpdated: 'Profile photo updated',
      resetDone: 'Template defaults restored',
    },
    dropOverlay: {
      title: 'Drop .resume.json to import',
      subtitle: 'Files stay strictly inside your browser',
    },
  },
  th: {
    brandSubtitle: 'สตูดิโอสร้างเรซูเม่ A4 ในเครื่อง',
    localOnlyBadge: 'เก็บเฉพาะในเบราว์เซอร์',
    resumeSelectorLabel: 'เรซูเม่ที่เปิดอยู่',
    actionsMenu: 'ไฟล์และคำสั่ง',
    newResume: 'สร้างเรซูเม่ใหม่',
    newBlank: 'หน้าว่างเปล่า',
    newSampleEn: 'ตัวอย่างภาษาอังกฤษ',
    newSampleTh: 'ตัวอย่างภาษาไทย',
    rename: 'เปลี่ยนชื่อ',
    duplicate: 'คัดลอก',
    delete: 'ลบ',
    importJson: 'นำเข้า .resume.json',
    exportJson: 'ส่งออก .resume.json',
    clearAllData: 'ล้างข้อมูลทั้งหมด',
    switchToLight: 'เปลี่ยนเป็นธีมสว่าง',
    switchToDark: 'เปลี่ยนเป็นธีมมืด',
    switchLangLabel: 'สลับภาษาหน้าจอ',
    mobileEditor: 'แก้ไขข้อมูล',
    mobilePreview: 'ตัวอย่าง A4',
    savedLocally: 'บันทึกในเบราว์เซอร์แล้ว',
    storageErrorPrefix: 'พื้นที่จัดเก็บเต็ม:',
    tabs: {
      general: 'ข้อมูลทั่วไป',
      contact: 'การติดต่อ',
      experience: 'ประสบการณ์',
      education: 'การศึกษา',
      skills: 'ทักษะ',
      extras: 'ส่วนเสริม',
      design: 'ดีไซน์',
    },
    visibility: {
      show: 'แสดง',
      hide: 'ซ่อน',
      showSection: 'แสดงส่วนนี้',
      hideSection: 'ซ่อนส่วนนี้',
    },
    common: {
      addItem: 'เพิ่มรายการ',
      addBullet: 'เพิ่มหัวข้อย่อย',
      remove: 'ลบ',
      moveUp: 'เลื่อนขึ้น',
      moveDown: 'เลื่อนลง',
      cancel: 'ยกเลิก',
      confirm: 'ยืนยัน',
      save: 'บันทึก',
      close: 'ปิด',
      reset: 'รีเซ็ต',
      resetDefaults: 'คืนค่าเริ่มต้น',
    },
    general: {
      heading: 'ข้อมูลส่วนตัวและรูปโปรไฟล์',
      photoTitle: 'รูปโปรไฟล์',
      photoHint: 'รองรับ JPG, PNG, WEBP, GIF ระบบจะย่อขนาดไม่เกิน 512px และเก็บไว้เฉพาะในเครื่องคุณ',
      uploadPhoto: 'อัปโหลดรูปภาพ',
      removePhoto: 'ลบรูป',
      photoSize: 'ขนาดรูป',
      nameLabel: 'ชื่อ - นามสกุล',
      namePlaceholder: 'ชื่อของคุณ',
      jobTitleLabel: 'ตำแหน่งงานเป้าหมาย',
      jobTitlePlaceholder: 'เช่น Senior Full Stack Developer',
      summaryLabel: 'สรุปประวัติโดยย่อ',
      summaryPlaceholder: 'สรุปประสบการณ์ จุดเด่น และเป้าหมายในการทำงาน...',
      photoProcessingError: 'ไม่สามารถอ่านรูปภาพนี้ได้ กรุณาเลือกไฟล์ JPG, PNG หรือ WEBP',
    },
    contact: {
      heading: 'ช่องทางการติดต่อ',
      phoneLabel: 'เบอร์โทรศัพท์',
      phonePlaceholder: '080-000-0000',
      emailLabel: 'อีเมล',
      emailPlaceholder: 'you@example.com',
      linkedinLabel: 'LinkedIn',
      linkedinPlaceholder: 'linkedin.com/in/your-handle',
      websiteLabel: 'เว็บไซต์ / พอร์ตโฟลิโอ',
      websitePlaceholder: 'your-site.example.com',
      addressLabel: 'ที่อยู่ / จังหวัด',
      addressPlaceholder: 'กรุงเทพมหานคร ประเทศไทย',
    },
    experience: {
      heading: 'ประสบการณ์ทำงาน',
      itemLabel: 'รายการที่',
      emptyTitle: 'ยังไม่มีประสบการณ์ทำงาน',
      emptyDesc: 'กดเพิ่มรายการเพื่อเริ่มใส่ประวัติการทำงานบนหน้า A4',
      jobTitleLabel: 'ตำแหน่งงาน',
      jobTitlePlaceholder: 'เช่น Frontend Engineer',
      companyLabel: 'บริษัท / องค์กร',
      companyPlaceholder: 'เช่น Northwind Labs',
      periodLabel: 'ช่วงเวลา',
      periodPlaceholder: 'เช่น ม.ค. 2023 - ปัจจุบัน',
      detailsLabel: 'หน้าที่ความรับผิดชอบและผลงาน',
      detailPlaceholder: 'อธิบายผลลัพธ์หรืองานหลักที่รับผิดชอบ...',
    },
    education: {
      heading: 'ประวัติการศึกษา',
      itemLabel: 'รายการที่',
      emptyTitle: 'ยังไม่มีประวัติการศึกษา',
      emptyDesc: 'เพิ่มวุฒิการศึกษา สถาบัน และเกรดเฉลี่ยของคุณ',
      degreeLabel: 'วุฒิการศึกษา / สาขา',
      degreePlaceholder: 'เช่น วท.บ. วิทยาการคอมพิวเตอร์',
      institutionLabel: 'สถาบันการศึกษา',
      institutionPlaceholder: 'ชื่อมหาวิทยาลัยหรือวิทยาลัย',
      periodLabel: 'ปีที่ศึกษา',
      periodPlaceholder: 'เช่น 2018 - 2022',
      gpaxLabel: 'เกรดเฉลี่ย / เกียรตินิยม',
      gpaxPlaceholder: 'เช่น 3.65 (เกียรตินิยม)',
    },
    skills: {
      heading: 'ทักษะความสามารถ',
      emptyTitle: 'ยังไม่มีกลุ่มทักษะ',
      emptyDesc: 'จัดหมวดหมู่ทักษะโดยคั่นรายการย่อยด้วยเครื่องหมายจุลภาค (,)',
      categoryLabel: 'หมวดหมู่',
      categoryPlaceholder: 'เช่น ภาษาโปรแกรม',
      itemsLabel: 'รายการทักษะ (คั่นด้วย ,)',
      itemsPlaceholder: 'TypeScript, React, Node.js, SQL',
    },
    extras: {
      heading: 'หมวดหมู่เสริม',
      projectsTitle: 'ผลงานและโปรเจกต์',
      projectsEmpty: 'ยังไม่มีโปรเจกต์ ส่วนนี้จะถูกซ่อนอัตโนมัติจนกว่าจะเพิ่มรายการ',
      projectName: 'ชื่อโปรเจกต์',
      projectNamePlaceholder: 'เช่น Open Ledger UI',
      projectRole: 'บทบาท',
      projectRolePlaceholder: 'เช่น ผู้พัฒนาหลัก',
      projectPeriod: 'ปี / ช่วงเวลา',
      projectPeriodPlaceholder: 'เช่น 2025',
      projectUrl: 'ลิงก์',
      projectUrlPlaceholder: 'github.com/you/project',
      projectDesc: 'รายละเอียด',
      projectDescPlaceholder: 'อธิบายสิ่งที่สร้างและผลลัพธ์แบบกระชับ',
      certsTitle: 'ใบรับรองและการอบรม',
      certsEmpty: 'ยังไม่มีใบรับรอง',
      certName: 'ชื่อใบรับรอง',
      certNamePlaceholder: 'เช่น AWS Solutions Architect',
      certIssuer: 'หน่วยงานที่ออก',
      certIssuerPlaceholder: 'เช่น Amazon Web Services',
      certYear: 'ปีที่ได้รับ',
      certYearPlaceholder: 'เช่น 2025',
      langsTitle: 'ภาษา',
      langsEmpty: 'ยังไม่มีรายการภาษา',
      langName: 'ภาษา',
      langNamePlaceholder: 'เช่น ภาษาอังกฤษ',
      langProficiency: 'ระดับความเชี่ยวชาญ',
      langProficiencyPlaceholder: 'เช่น ดีมาก / คล่องแคล่ว / B2',
    },
    design: {
      templatesHeading: 'เลือกเทมเพลต',
      styleHeading: 'ฟอนต์และสี',
      accentColor: 'สีหลัก (Accent)',
      headingLanguage: 'ภาษาหัวข้อในเรซูเม่',
      fontFamily: 'แบบตัวอักษร',
      fontSize: 'ขนาดตัวอักษรรวม',
      margins: 'ระยะขอบกระดาษ',
      sizeOptions: { small: 'กระชับ', medium: 'สมดุล', large: 'อ่านใหญ่' },
      marginOptions: { compact: 'แคบ', normal: 'ปกติ', spacious: 'กว้าง' },
      customSizesHeading: 'ปรับขนาดตัวอักษรรายส่วน (px)',
      customSizesHint: 'บันทึกแยกตามเทมเพลต สามารถกดคืนค่าเริ่มต้นได้ทุกเมื่อ',
      customGapsHeading: 'ปรับระยะห่างรายส่วน (px)',
      customGapsHint: 'ควบคุมช่องไฟแนวตั้งและขอบแถบข้างของเทมเพลตปัจจุบัน',
      sizeLabels: {
        name: 'ชื่อผู้สมัคร',
        title: 'ตำแหน่งงาน',
        sectionHeading: 'หัวข้อส่วนหลัก',
        summaryBody: 'เนื้อหาประวัติย่อ',
        contactLabel: 'ป้ายข้อมูลติดต่อ',
        contactValue: 'ข้อมูลติดต่อ',
        expTitle: 'ชื่อตำแหน่งงาน',
        expCompany: 'ชื่อบริษัท',
        expPeriod: 'ช่วงเวลาทำงาน',
        expDetails: 'รายละเอียดหัวข้อย่อย',
        expLineHeight: 'ระยะบรรทัดหัวข้อย่อย',
        eduDegree: 'วุฒิการศึกษา',
        eduInst: 'สถาบันการศึกษา',
        eduPeriod: 'ช่วงเวลาเรียน',
        skillCat: 'หมวดหมู่ทักษะ',
        skillItems: 'รายการทักษะ',
      },
      gapLabels: {
        mainSection: 'ระยะห่างระหว่างส่วนหลัก',
        sidebarSection: 'ระยะห่างส่วนแถบข้าง',
        expItem: 'ระยะห่างระหว่างงาน',
        eduItem: 'ระยะห่างระหว่างการศึกษา',
        skillItem: 'ระยะห่างระหว่างทักษะ',
        contactItem: 'ระยะห่างช่องทางติดต่อ',
        sidebarPadding: 'ระยะขอบแถบข้าง',
      },
    },
    preview: {
      label: 'ตัวอย่าง A4',
      fitButton: 'พอดีจอ',
      zoomIn: 'ขยาย',
      zoomOut: 'ย่อ',
      autoFitBadge: 'ปรับพอดีหน้า',
      exportPng: 'รูป PNG (3x)',
      exportPdf: 'ไฟล์ PDF',
      printVectorPdf: 'พิมพ์ / Vector PDF',
      exportingPng: 'กำลังสร้าง PNG...',
      exportingPdf: 'กำลังสร้าง PDF...',
    },
    modals: {
      createTitle: 'สร้างเรซูเม่ใหม่',
      createNameLabel: 'ชื่อไฟล์เรซูเม่',
      createNamePlaceholder: 'เช่น เรซูเม่สมัครงาน 2026',
      createPresetLabel: 'เริ่มจากแม่แบบ',
      renameTitle: 'เปลี่ยนชื่อเรซูเม่',
      renameLabel: 'ชื่อใหม่',
      deleteTitle: 'ยืนยันการลบเรซูเม่?',
      deleteDesc: 'ข้อมูลจะถูกลบออกจากเบราว์เซอร์ของคุณ แนะนำให้ส่งออกไฟล์ .resume.json เก็บไว้ก่อนหากอาจต้องใช้ภายหลัง',
      clearAllTitle: 'ล้างข้อมูลทั้งหมดในเบราว์เซอร์?',
      clearAllDesc: 'เรซูเม่ทั้งหมดในเบราว์เซอร์นี้จะถูกลบ และแทนที่ด้วยตัวอย่างเริ่มต้น',
    },
    toasts: {
      created: 'สร้างเรซูเม่ใหม่เรียบร้อย',
      renamed: 'เปลี่ยนชื่อเรียบร้อย',
      duplicated: 'คัดลอกเรซูเม่เรียบร้อย',
      deleted: 'ลบเรซูเม่เรียบร้อย',
      cleared: 'ล้างข้อมูลในเบราว์เซอร์แล้ว',
      exportedJson: 'ส่งออกไฟล์ .resume.json แล้ว',
      importedJson: 'นำเข้าไฟล์เรซูเม่เรียบร้อย',
      importedLegacy: 'นำเข้าและแปลงไฟล์เวอร์ชันเก่าเรียบร้อย',
      importFailedJson: 'รูปแบบไฟล์ JSON ไม่ถูกต้อง',
      importFailedSchema: 'โครงสร้างข้อมูลในไฟล์ไม่ตรงตามมาตรฐาน',
      exportedPng: 'ดาวน์โหลด PNG ความละเอียดสูงแล้ว',
      exportedPdf: 'ดาวน์โหลดไฟล์ PDF แล้ว',
      exportFailed: 'ส่งออกไม่สำเร็จ กรุณาลองใหม่อีกครั้ง',
      photoUpdated: 'อัปเดตรูปโปรไฟล์แล้ว',
      resetDone: 'คืนค่าเริ่มต้นของเทมเพลตแล้ว',
    },
    dropOverlay: {
      title: 'วางไฟล์ .resume.json เพื่อนำเข้า',
      subtitle: 'ไฟล์ถูกประมวลผลภายในเบราว์เซอร์ของคุณเท่านั้น',
    },
  },
};
