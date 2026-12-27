// gitprofile.config.ts

const CONFIG = {
  github: {
    username: 'lhy4290', // 你的 GitHub 帳號
  },
  /**
   * 因為你的儲存庫名稱是 lhy4290.github.io，
   * 這裡必須設定為 '/'，網頁才能正常解析！
   */
  base: '/',
  projects: {
    github: {
      display: true, // 自動顯示 GitHub 專案
      header: 'Github Projects',
      mode: 'manual', // 自動抓取
      automatic: {
        sortBy: 'updated', // 改為依據最後更新時間排序，讓新專案排前面
        limit: 8, // 畫面上最多顯示幾個專案
        exclude: {
          forks: false, 
          projects: [], // 這裡可以填入你不想顯示在首頁的專案名稱
        },
      },
      manual: {
        projects: [
          'lhy4290/global_placement',
          'lhy4290/Comprehensive-Developer-Ecosystem-Analysis',
          'lhy4290/SpaceDataCollection',
          'lhy4290/Tesla-Customer-Relationship-Analysis',
          'lhy4290/Optimization',
          'lhy4290/FinTech',
          'DreamerForJay/kinsun.ai',
          'lhy4290/HackRail-TransferPlatform',
          'lhy4290/PrecogRail',
          'lhy4290/ScrewSense',
          'lhy4290/SubsidySystem',
          'lhy4290/Stock-Platform'
        ], 
      },
    },
    external: {
      header: 'Business & Special Projects', 
      projects: [
        // ---- Special Projects 區區 ----
        {
          title: '【Special Project】 Enterprise Decision Support System Combining Generative Artificial Intelligence and Constrained Optimization',
          description: 'Solving enterprise logistics route problems',
          imageUrl: 'https://github.com/lhy4290/mywebsitematerial/blob/main/%E6%9C%AA%E5%91%BD%E5%90%8D%E8%A8%AD%E8%A8%88/4.png?raw=true',
          link: 'https://drive.google.com/drive/folders/1lDnk9YRvKD0ediuuTrLIamEBUsVrDJmo?usp=drive_link',
        },
        {
          title: '【Special Project】 Big Data Salary Prediction Simulation System',
          description: 'Solving the problem of opaque job and salary information abroad',
          imageUrl: 'https://github.com/lhy4290/mywebsitematerial/blob/main/%E6%9C%AA%E5%91%BD%E5%90%8D%E8%A8%AD%E8%A8%88/3.png?raw=true',
          link: 'https://drive.google.com/drive/folders/1AuniF2BGd4yOWWtZ2QE3SHsM9G0JeKd3?usp=drive_link',
        },
        // ---- Business Projects 區區 ----
        {
          title: '【Business Project】 Startup proposal collection system',
          description: 'Ideas and creativity of fundraising systems',
          imageUrl: 'https://github.com/lhy4290/mywebsitematerial/blob/main/%E6%9C%AA%E5%91%BD%E5%90%8D%E8%A8%AD%E8%A8%88/2.png?raw=true',
          link: 'https://drive.google.com/file/d/1Dbycx6vHATuKa_WNb8NdEhke2upC2Wo-/view?usp=drive_link',
        },
        {
          title: '【Business Project】 International Marketing Plan for Air Purifiers',
          description: 'Marketing strategies for selling products in overseas markets',
          imageUrl: 'https://github.com/lhy4290/mywebsitematerial/blob/main/%E6%9C%AA%E5%91%BD%E5%90%8D%E8%A8%AD%E8%A8%88/1.png?raw=true',
          link: 'https://drive.google.com/file/d/1Vk-mVr-Xiw0fYFXfRjzAwfELAjGqff2K/view?usp=drive_link',
        },
        {
          title: '【Business Project】 Taiwan Bopiliao Specialty Products Project',
          description: 'How to integrate history into products and make them more widely known?',
          imageUrl: 'https://github.com/lhy4290/mywebsitematerial/blob/main/%E6%9C%AA%E5%91%BD%E5%90%8D%E8%A8%AD%E8%A8%88/5.png?raw=true',
          link: 'https://drive.google.com/file/d/1BvThHDaFAaA4ky2wut8lV-rQ8qqWMOTD/view?usp=drive_link',
        },
      ],
    },
  },
  seo: { 
    title: 'Portfolio of Heng-Yu Liu', 
    description: 'Information and Financial Management Student | Portfolio', 
    imageURL: '' 
  },
  social: {
    linkedin: 'heng-yu-liu', // 填入你的 LinkedIn 網址 ID
    x: '',
    mastodon: '',
    researchGate: '',
    facebook: '',
    instagram: '',
    reddit: '',
    threads: '',
    youtube: '', 
    udemy: '',
    dribbble: '',
    behance: '',
    medium: '',
    dev: '',
    stackoverflow: '', 
    discord: '',
    telegram: '',
    website: 'https://lhy4290.github.io/Portfolio/LIUHENGYU.html', // 如果有其他個人網站可以放這
    phone: '',
    email: 'iris.liu4290@gmail.com', // 可以填入你的聯絡信箱
  },
  resume: {
    fileUrl: '', // 留空會自動隱藏「下載履歷」按鈕，之後有 PDF 履歷可以上傳雲端後貼過來
  },
  skills: [
    'Python',
    'Pandas',
    'HTML',
    'JavaScript',
    'Data Analysis',
    'Data Visualization',
    'Power BI',
    'Markdown',
    'Finance & Information Management',
  ],
  experiences: [
    // 如果目前想先隱藏工作經驗，可以把整段刪除或留空。以下為預設範本，可自行修改：
    {
      company: '104 Corporation',
      position: 'Social Marketing Data Analysis',
      from: '2024-07',
      to: '2025-07',
      companyLink: 'https://www.instagram.com/104student/',
    },
    {
      company: 'UNIQLO',
      position: 'Employer Branding',
      from: '2024-10',
      to: '2025-05',
      companyLink: 'https://www.fastretailing.com/employment/zh_cht/about/tw/brands.html',
    },
    {
      company: 'SPONYA',
      position: 'Social Marketing Data Analysis',
      from: '2024-10',
      to: '2025-05',
      companyLink: 'https://sponya.co/',
    },
  ],
  certifications: [
    {
      name: 'IBM Data Science',
      body: 'Professional Certificate',
      year: '2026',
      link: '',
    },
    {
      name: 'IBM AI Developer (GenAI Apps)',
      body: 'Professional Certificate',
      year: '2026',
      link: '',
    },// 證照、語言檢定（例如未來考取的 IELTS 分數）可以寫在這裡
    {
      name: 'IBM Data Analyst',
      body: 'Professional Certificate',
      year: '2026',
      link: '',
    },
    {
      name: 'Google AI',
      body: 'Professional Certificate',
      year: '2026',
      link: '',
    },
    {
      name: 'Google Data Analytics',
      body: 'Professional Certificate',
      year: '2026',
      link: '',
    },
    {
      name: 'Google Project Management (Agile)',
      body: 'Professional Certificate',
      year: '2026',
      link: '',
    },
    {
      name: 'Google Digital Marketing',
      body: 'Professional Certificate',
      year: '2026',
      link: '',
    },
    {
      name: 'Meta Data Analyst',
      body: 'Professional Certificate',
      year: '2026',
      link: '',
    },
    {
      name: 'Microsoft Power BI (PL-300)',
      body: 'Professional Certificate',
      year: '2026',
      link: '',
    },
    {
      name: 'NVIDIA Networking',
      body: 'Professional Certificate',
      year: '2026',
      link: '',
    },
    {
      name: 'AWS Cloud Practitioner Essentials',
      body: 'Training & Certification',
      year: '2026',
      link: '',
    },
    {
      name: 'Google Cybersecurity',
      body: 'Professional Certificate',
      year: '2026',
      link: '',
    },
  ],
  educations: [
    {
      institution: 'National Taipei University of Technology (NTUT)',
      degree: 'Finance and Information Management',
      from: '2023',
      to: '2027',
    },
    {
      institution: 'FH Technikum Wien ',
      degree: 'Business Informatics',
      from: '2025',
      to: '2026',
    },
  ],
  publications: [
    {
      title:
        'A Vehicle Routing System Integrating Google Route Optimization API and Generative Artificial Intelligence',
      conferenceName:
        '2026 International Symposium on Novel and Sustainable Technology (ISNST 2026), Tainan, Taiwan — Oral Presentation',
      journalName: '',
      authors:
        'Chien Wen Wu, Heng Yu Liu, Ming Hui Lee, Po Han Yen, Ling Wei Huang, Yu Syuan Chen, Hui Yu Lo, Shih Yin Wu',
      link: 'https://isnst.eng.stust.edu.tw/2026/',
      description:
        'Lead developer and presenter. Proposed a three-module pipeline in which an LLM (LangChain + Gemini 2.5 Pro) turns free-text delivery notes into validated routing constraints, the Google Route Optimization API plans fleet routes, and an explainable-AI layer explains each routing decision in plain language.',
    },
    {
      title:
        'Enterprise Decision Support System Combining Generative AI and Constrained Optimization',
      conferenceName:
        '2026 Symposium on Smart Living Technology and Management (SLTM 2026), Huafan University, Taiwan',
      journalName: '',
      authors:
        'Chien Wen Wu, Heng Yu Liu, Ming Hui Lee, Po Han Yen, Ling Wei Huang, Yu Syuan Chen, Hui Yu Lo, Shih Yin Wu',
      link: 'https://github.com/lhy4290/Optimization',
      description:
        'Lead developer and co-author. Built a decision support prototype that converts natural-language logistics requests into Vehicle Routing Problem inputs and returns optimised routes, with built-in handling of incomplete addresses, missing departure times and overloaded vehicles.',
    },
  ],
  blog: {
    source: 'dev', 
    username: '', // 留空會隱藏部落格區塊
    limit: 2, 
  },
  googleAnalytics: {
    id: '', 
  },
  hotjar: { id: '', snippetVersion: 6 },
  themeConfig: {
    defaultTheme: 'lofi', // 預設的極簡風格

    disableSwitch: false, // 允許訪客切換黑夜/白天模式
    respectPrefersColorScheme: false,
    displayAvatarRing: true,

    // 支援的主題清單
    themes: [
      'light',
      'dark',
      'cupcake',
      'emerald',
      'corporate',
      'retro',
      'cyberpunk',
      'lofi',
      'dracula',
      'nord',
      'sunset',
    ],
  },

  // 頁尾
  footer: `Made with <a class="text-primary" href="https://github.com/arifszn/gitprofile" target="_blank" rel="noreferrer">GitProfile</a> and ❤️`,

  enablePWA: true,
};

export default CONFIG;
