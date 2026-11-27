export type Lang = 'vi' | 'en';

export interface EngineerCaseStudy {
  id: string;
  number: string;
  title: Record<Lang, string>;
  repoName: string;
  githubUrl: string;
  liveUrl?: string;
  accent: string;
  logoImage: string;
  scaleBadge: Record<Lang, string>;
  role: Record<Lang, string>;
  teamContext: Record<Lang, string>;
  year: Record<Lang, string>;
  tagline: Record<Lang, string>;
  problem: Record<Lang, string>;
  solution: Record<Lang, string>;
  architectureFlow: string[];
  impact: Record<Lang, string[]>;
  techStack: string[];
}

export interface SkillGroup {
  category: Record<Lang, string>;
  items: {
    name: string;
    context: Record<Lang, string>;
  }[];
}

export interface ExperienceItem {
  title: Record<Lang, string>;
  org: string;
  period: Record<Lang, string>;
  type: Record<Lang, string>;
  bullets: Record<Lang, string[]>;
}

export const PROFILE = {
  name: 'Lê Công Chung',
  handle: '@lechung2k5',
  avatar: '/img-chung/chung-Photoroom.png?v=2',
  portraits: [
    '/img-chung/chung-Photoroom.png?v=2',
    '/img-chung/DSC08481-Photoroom.png?v=2',
    '/img-chung/DSC08508-Photoroom.png?v=2',
    '/img-chung/IMG_5848-Recovered-Photoroom.png?v=2',
    '/img-chung/IMG_6222-Photoroom.png?v=2',
    '/img-chung/IMG_7498-Photoroom.png?v=2',
  ],
  github: 'https://github.com/lechung2k5',
  linkedin: 'https://www.linkedin.com/in/lechung205',
  email: 'lechung020905@gmail.com',
  cvUrl: {
    vi: '/LeCongChung_CV_VI.pdf',
    en: '/LeCongChung_CV_EN.pdf',
  },
  location: 'TP. Hồ Chí Minh, Việt Nam',
  engineerTitle: {
    vi: 'Full-stack Developer Intern · TypeScript / NestJS / React',
    en: 'Full-stack Developer Intern · TypeScript / NestJS / React',
  },
  engineerSummary: {
    vi: 'Sinh viên năm 4 ngành Kỹ thuật Phần mềm (IUH) định hướng Full-stack Developer. Có kinh nghiệm thiết kế và triển khai các hệ thống real-time (Socket.IO, MQTT), tích hợp IoT và kiến trúc Monorepo trên AWS (EC2, DynamoDB, S3) kết hợp Redis và Docker.',
    en: 'Final-year Software Engineering student (IUH) focused on Full-stack Development. Experienced in designing and deploying real-time systems (Socket.IO, MQTT), IoT integrations, and Monorepo architectures on AWS (EC2, DynamoDB, S3), Redis, and Docker.',
  },
};

export const APPLIED_TECH_STACKS: string[] = [
  'TypeScript',
  'JavaScript',
  'React / Next.js',
  'React Native (Expo)',
  'NestJS',
  'Node.js',
  'Java / Spring Boot',
  'Socket.IO',
  'AWS DynamoDB',
  'AWS S3 / EC2 / Chime',
  'PostgreSQL',
  'Redis',
  'RabbitMQ',
  'MQTT / ESP32',
  'Three.js',
  'Prisma',
  'Docker',
  'Turborepo',
  'Playwright',
  'Git',
  'Vercel',
];

// TOP 3 Flagship Projects (100% synced with Harvard CV)
export const ENGINEER_CASE_STUDIES: EngineerCaseStudy[] = [
  {
    id: 'citymart-smartwarehouse',
    number: '01',
    title: {
      vi: 'CityMart — Hệ thống Quản lý Kho Thực phẩm Thông minh',
      en: 'CityMart — Smart Food Warehouse Management System',
    },
    repoName: 'SmartWarehouse',
    githubUrl: 'https://github.com/Chituongnguyen24/SmartWarehouse',
    liveUrl: 'https://smartwarehouse-kltn.duckdns.org/',
    accent: '#0ea5e9',
    logoImage: '/showcase/citymart-logo.png',
    scaleBadge: { vi: 'Khóa luận tốt nghiệp', en: 'Graduation Thesis' },
    role: { vi: 'Full-stack & IoT Integration Developer', en: 'Full-stack & IoT Integration Developer' },
    teamContext: { vi: 'Nhóm 2 thành viên', en: 'Team of 2' },
    year: { vi: '08/2026 – nay', en: '08/2026 – Present' },
    tagline: {
      vi: 'Hệ thống quản lý kho thực phẩm tích hợp xuất kho FEFO, cảm biến ESP32 MQTT & mô phỏng kho 3D',
      en: 'Smart food warehouse system with FEFO dispatching, ESP32 MQTT telemetry & 3D visualization',
    },
    problem: {
      vi: 'Thực phẩm tươi sống và đông lạnh dễ hư hỏng nếu nhiệt độ kho vượt ngưỡng hoặc xuất kho sai thứ tự hạn dùng, đồng thời nhân viên kho thiếu giao diện trực quan để theo dõi vị trí lô hàng và trạng thái nhiệt độ.',
      en: 'Fresh and frozen food spoils quickly if storage temperatures drift or lots are dispatched out of expiration order, while staff lack a visual interface for bin locations and live temperatures.',
    },
    solution: {
      vi: 'Trực tiếp phụ trách luồng xuất kho theo hạn sử dụng FEFO theo từng mã lô trên PostgreSQL, pipeline cảm biến ESP32 → Mosquitto MQTT → RabbitMQ và triển khai hệ thống lên AWS EC2 bằng Docker Compose; phối hợp xây dựng giao diện mô phỏng kho 3D bằng Three.js.',
      en: 'Owned FEFO outbound dispatching and batch-level tracking on PostgreSQL, the ESP32 → Mosquitto MQTT → RabbitMQ pipeline, and Docker Compose deployment on AWS EC2; collaborated on a Three.js 3D warehouse visualization.',
    },
    architectureFlow: [
      'ESP32 + MQTT',
      'NestJS + RabbitMQ',
      'PostgreSQL (FEFO)',
      'Three.js 3D + Web/Mobile',
    ],
    impact: {
      vi: [
        'Giám sát 4 vùng nhiệt độ kho (-22°C đến 25°C) qua ESP32 & MQTT, tự động phát cảnh báo khi nhiệt độ vượt ngưỡng liên tục trên 60 giây',
        'Triển khai hệ thống (Web Dashboard, Customer Web, Mobile Apps) lên AWS EC2 bằng Docker Compose',
      ],
      en: [
        'Monitored 4 warehouse temperature zones (-22°C to 25°C) via ESP32 & MQTT, triggering automated alerts when thresholds are continuously exceeded for over 60 seconds',
        'Deployed the system (Web Dashboard, Customer Web, Mobile Apps) to AWS EC2 using Docker Compose',
      ],
    },
    techStack: ['NestJS', 'Next.js', 'React', 'Three.js', 'Expo', 'PostgreSQL', 'RabbitMQ', 'MQTT / ESP32', 'Docker'],
  },
  {
    id: 'phuiscore-web',
    number: '02',
    title: {
      vi: 'PhuiScore — Nền tảng Dữ liệu Bóng đá Thời gian thực',
      en: 'PhuiScore — Real-time Football Data Platform',
    },
    repoName: 'phuiscore-web',
    githubUrl: 'https://github.com/lechung2k5/phuiscore-web',
    liveUrl: 'https://phuiscore-web-next-9n3b.vercel.app',
    accent: '#22d3ee',
    logoImage: '/showcase/phuiscore-logo.png',
    scaleBadge: { vi: 'Dự án cá nhân', en: 'Personal Project' },
    role: { vi: 'Full-stack Developer', en: 'Full-stack Developer' },
    teamContext: { vi: 'Dự án cá nhân', en: 'Personal Project' },
    year: { vi: '02/2026 – nay', en: '02/2026 – Present' },
    tagline: {
      vi: 'Nền tảng thu thập dữ liệu trận đấu tự động, đồng bộ tỉ số/đồng hồ thời gian thực & livestream',
      en: 'Automated match data platform with real-time scoreboard/clock sync & livestream integration',
    },
    problem: {
      vi: 'Các giải bóng đá phong trào thiếu một nền tảng tập trung để khán giả theo dõi lịch đấu, bảng xếp hạng tự động, đồng bộ tỉ số/đồng hồ trận đấu theo thời gian thực và xem livestream tại một nơi.',
      en: 'Local football tournaments lacked a centralized platform for automated schedules/standings, real-time scoreboard/clock sync, and embedded livestreams.',
    },
    solution: {
      vi: 'Xây dựng hệ thống crawler tự động thu thập lịch đấu và bảng xếp hạng vào AWS DynamoDB, đồng bộ tỉ số/đồng hồ trận đấu thời gian thực qua Socket.IO và tích hợp livestream trong kiến trúc Turborepo Monorepo (Next.js, Node.js, TypeScript).',
      en: 'Built an automated API crawler ingesting schedules and standings into AWS DynamoDB, real-time match score/clock synchronization via Socket.IO, and livestream embedding in a Turborepo Monorepo (Next.js, Node.js, TypeScript).',
    },
    architectureFlow: [
      'API Data Crawler',
      'Node.js + Socket.IO',
      'AWS DynamoDB',
      'Next.js + Turborepo',
    ],
    impact: {
      vi: [
        'Áp dụng thực tế cho giải đấu 8 đội với khoảng 100 người dùng truy cập theo dõi tỉ số, đồng hồ & livestream',
        'Thay thế quy trình nhập liệu thủ công lịch thi đấu & BXH bằng crawler tự động vào AWS DynamoDB',
      ],
      en: [
        'Deployed for a live 8-team tournament serving ~100 users for real-time score/clock tracking & stream viewing',
        'Replaced manual schedule & standings entry with an automated AWS DynamoDB crawler',
      ],
    },
    techStack: ['Next.js', 'Node.js', 'TypeScript', 'Socket.IO', 'AWS DynamoDB', 'Turborepo'],
  },
  {
    id: 'zalo-for-education',
    number: '03',
    title: {
      vi: 'ZaloEdu (EnuNest) — Nền tảng Giao tiếp & Học tập Trực tuyến',
      en: 'ZaloEdu (EnuNest) — Online Education & Messaging Platform',
    },
    repoName: 'ZaloForEducation',
    githubUrl: 'https://github.com/lechung2k5/ZaloForEducation',
    liveUrl: 'https://zalo-for-education-web.vercel.app',
    accent: '#6366f1',
    logoImage: '/showcase/enunest-logo.png',
    scaleBadge: { vi: 'Dự án môn học', en: 'Course Project' },
    role: { vi: 'Team Lead & Full-stack Developer', en: 'Team Lead & Full-stack Developer' },
    teamContext: { vi: 'Nhóm 4 thành viên', en: 'Team of 4' },
    year: { vi: '03/2026 – 06/2026', en: '03/2026 – 06/2026' },
    tagline: {
      vi: 'Nền tảng học tập và giao tiếp trực tuyến tích hợp chat, gọi video AWS Chime & trợ lý AI',
      en: 'Online education & messaging platform with AWS Chime video calls & AI assistant',
    },
    problem: {
      vi: 'Giảng viên và sinh viên cần môi trường trao đổi học tập và quản lý lớp học tập trung, tích hợp nhắn tin real-time, gọi video, trợ lý AI và đồng bộ dữ liệu giữa Web và Mobile.',
      en: 'Lecturers and students needed a unified academic workspace combining real-time chat, video calls, AI assistance, and shared data models across Web and Mobile.',
    },
    solution: {
      vi: 'Phụ trách kiến trúc Monorepo (NestJS, React, React Native) đồng bộ TypeScript DTO; thiết kế Single-Table DynamoDB + Redis cache để giảm truy vấn lặp; phát triển các module cốt lõi trong hơn 40 chức năng gồm chat real-time, gọi video (AWS Chime), trợ lý AI (OpenRouter), phiên đa thiết bị, AWS S3 và Email OTP.',
      en: 'Architected a Monorepo (NestJS, React, React Native) sharing TypeScript DTOs; designed a Single-Table DynamoDB schema with Redis caching to reduce redundant queries; implemented core modules across 40+ features including real-time chat, AWS Chime video calls, OpenRouter AI assistant, multi-device sessions, S3, and Email OTP.',
    },
    architectureFlow: [
      'React & React Native',
      'NestJS + Socket.IO',
      'Redis + AWS Chime/S3',
      'DynamoDB Single-Table',
    ],
    impact: {
      vi: [
        'Phát triển hơn 40 chức năng trên Web, Mobile, Backend và triển khai lên Vercel',
        'Thiết kế Single-Table DynamoDB kết hợp Redis cache giúp giảm truy vấn lặp và đồng bộ DTO giữa các nền tảng',
      ],
      en: [
        'Implemented 40+ features across Web, Mobile, and Backend with deployment on Vercel',
        'Designed Single-Table DynamoDB with Redis caching to reduce redundant queries and keep DTOs synced across platforms',
      ],
    },
    techStack: ['NestJS', 'React', 'React Native', 'Socket.IO', 'Redis', 'AWS DynamoDB', 'AWS Chime', 'AWS S3', 'OpenRouter'],
  },
];

// Secondary Coursework Projects
export const OTHER_PROJECTS: EngineerCaseStudy[] = [
  {
    id: 'web-ban-rau-xanh',
    number: '04',
    title: {
      vi: 'HoNa Fresh — TMĐT Nông sản VietGAP',
      en: 'HoNa Fresh — VietGAP Organic E-Commerce',
    },
    repoName: 'WebBanRauXanh',
    githubUrl: 'https://github.com/lechung2k5/WebBanRauXanh',
    accent: '#10b981',
    logoImage: '/showcase/honafresh-logo.png',
    scaleBadge: { vi: 'Dự án môn học', en: 'Course Project' },
    role: { vi: 'Full-stack & System Developer', en: 'Full-stack & System Developer' },
    teamContext: { vi: 'Nhóm 3–5 thành viên', en: 'Team of 3–5' },
    year: { vi: '2026', en: '2026' },
    tagline: {
      vi: 'Nền tảng TMĐT nông sản & rau sạch chuẩn VietGAP / Organic từ nông trại đến bàn ăn',
      en: 'VietGAP & Organic farm-to-table e-commerce platform',
    },
    problem: {
      vi: 'Chuỗi cung ứng rau sạch VietGAP/Organic cần hệ thống thương mại điện tử minh bạch lô thu hoạch, đồng bộ đơn hàng giữa khách mua trên Web và nhân viên kho/giao nhận dùng Mobile App.',
      en: 'VietGAP/Organic produce supply chains needed transparent harvest-lot traceability syncing web shoppers with warehouse/delivery staff on mobile.',
    },
    solution: {
      vi: 'Phát triển hệ sinh thái đa nền tảng gồm Web Storefront Next.js, Backend API Java Spring Boot (Gradle), cơ sở dữ liệu PostgreSQL, Staff Mobile APK (Capacitor), xác thực Gmail OTP và kiểm thử E2E bằng Playwright.',
      en: 'Delivered a multi-platform ecosystem: Next.js Web Storefront, Java Spring Boot API, PostgreSQL database, Staff Mobile APK (Capacitor), Gmail OTP auth, and Playwright E2E tests.',
    },
    architectureFlow: ['Next.js + Mobile APK', 'Java Spring Boot', 'PostgreSQL', 'Playwright E2E'],
    impact: {
      vi: [
        'Hoàn thiện luồng mua hàng, quản lý lô thu hoạch & app nhân viên (.apk)',
        'Đóng gói Docker Compose và xây dựng bộ kiểm thử tự động E2E với Playwright',
      ],
      en: [
        'Completed buyer storefront, harvest-lot management & Staff Android APK',
        'Dockerized deployment backed by automated Playwright E2E tests',
      ],
    },
    techStack: ['Next.js', 'Java Spring Boot', 'PostgreSQL', 'Capacitor', 'Docker', 'Playwright'],
  },
  {
    id: 'jobflash',
    number: '05',
    title: {
      vi: 'JobFlash — Kết nối Thợ & Việc làm tức thì',
      en: 'JobFlash — On-Demand Worker & Gig Platform',
    },
    repoName: 'JobFlash',
    githubUrl: 'https://github.com/lechung2k5/JobFlash',
    accent: '#f59e0b',
    logoImage: '/showcase/jobflash-logo.png',
    scaleBadge: { vi: 'Dự án môn học', en: 'Course Project' },
    role: { vi: 'Mobile & Backend Developer', en: 'Mobile & Backend Developer' },
    teamContext: { vi: 'Dự án môn học', en: 'Course Project' },
    year: { vi: '2026', en: '2026' },
    tagline: {
      vi: 'Ứng dụng di động 2 vai trò (Requester / Worker) kết nối thuê thợ nhanh qua 8 danh mục dịch vụ',
      en: 'Dual-role mobile app connecting Requesters and Workers across 8 service categories',
    },
    problem: {
      vi: 'Người dùng cần thuê thợ kỹ thuật hoặc lao động phổ thông nhanh chóng, trong khi người lao động có tay nghề lại thiếu kênh nhận việc tức thì không đòi hỏi bằng cấp.',
      en: 'Requesters needed quick access to skilled workers, while blue-collar workers lacked an instant dispatch app without degree barriers.',
    },
    solution: {
      vi: 'Phát triển Mobile App bằng React Native + Expo cho 2 vai trò (Requester / Worker) qua 8 danh mục dịch vụ, kết nối Backend NestJS + Prisma ORM và Dockerized Database/Cache.',
      en: 'Built a dual-role React Native + Expo app (Requester / Worker) across 8 service categories backed by NestJS, Prisma ORM, and Dockerized DB/Cache.',
    },
    architectureFlow: ['React Native (Expo)', 'NestJS API', 'Prisma ORM', 'Docker DB & Cache'],
    impact: {
      vi: [
        'Hoàn thiện luồng đặt thợ, nhận việc và quản lý 8 nhóm dịch vụ cốt lõi',
        'Đóng gói Docker Compose giúp khởi chạy toàn bộ Backend & Database chỉ với một lệnh',
      ],
      en: [
        'Completed end-to-end dispatch, job acceptance, and 8 service verticals',
        'Docker Compose setup enabling one-command Backend & Database spin-up',
      ],
    },
    techStack: ['React Native', 'Expo', 'TypeScript', 'NestJS', 'Prisma', 'Docker'],
  },
];

export const ENGINEER_SKILLS: SkillGroup[] = [
  {
    category: { vi: 'Thành thạo / Dùng chính', en: 'Proficient / Primary' },
    items: [
      {
        name: 'TypeScript / JavaScript · React & Next.js',
        context: { vi: 'Stack chính trong CityMart, PhuiScore, ZaloEdu', en: 'Core stack in CityMart, PhuiScore, ZaloEdu' },
      },
      {
        name: 'NestJS & Node.js',
        context: {
          vi: 'NestJS trong CityMart, ZaloEdu, JobFlash; Node.js trong PhuiScore',
          en: 'NestJS in CityMart, ZaloEdu, JobFlash; Node.js in PhuiScore',
        },
      },
      {
        name: 'PostgreSQL, AWS DynamoDB, RabbitMQ & Socket.IO',
        context: { vi: 'Lõi dữ liệu & real-time trong CityMart, PhuiScore và ZaloEdu', en: 'Core database & real-time layers in CityMart, PhuiScore, and ZaloEdu' },
      },
    ],
  },
  {
    category: { vi: 'Đã từng áp dụng trong dự án', en: 'Used in Projects' },
    items: [
      {
        name: 'React Native (Expo) & Java Spring Boot',
        context: { vi: 'Mobile App (CityMart, ZaloEdu, JobFlash) & Backend HoNa Fresh', en: 'Mobile Apps (CityMart, ZaloEdu, JobFlash) & HoNa Fresh backend' },
      },
      {
        name: 'Redis, MQTT / ESP32 & Three.js',
        context: { vi: 'Caching (ZaloEdu), IoT kho lạnh & mô phỏng 3D (CityMart)', en: 'Caching (ZaloEdu), cold-chain IoT & 3D warehouse view (CityMart)' },
      },
      {
        name: 'Prisma & Playwright',
        context: { vi: 'ORM trong JobFlash & kiểm thử tự động E2E trong HoNa Fresh', en: 'ORM in JobFlash & automated E2E testing in HoNa Fresh' },
      },
    ],
  },
  {
    category: { vi: 'Cloud, DevOps & Công cụ', en: 'Cloud, DevOps & Tooling' },
    items: [
      {
        name: 'AWS (EC2, DynamoDB, S3, Chime)',
        context: { vi: 'Triển khai hệ thống, lưu trữ media & gọi video trực tuyến', en: 'Cloud hosting, S3 media storage & Chime video calls' },
      },
      {
        name: 'Docker, Git/GitHub, Turborepo & Vercel',
        context: { vi: 'Đóng gói container, quản lý Monorepo & triển khai production', en: 'Containerization, Monorepo workflows & production deploys' },
      },
    ],
  },
];

export const ENGINEER_EXPERIENCES: ExperienceItem[] = [
  {
    title: {
      vi: 'Full-stack & Broadcast Tooling Developer',
      en: 'Full-stack & Broadcast Tooling Developer',
    },
    org: 'Bóng Đá Số Media',
    period: { vi: '02/2024 – nay', en: '02/2024 – Present' },
    type: { vi: 'Kinh nghiệm thực tế', en: 'Real-world Experience' },
    bullets: {
      vi: [
        'Phát triển hệ thống web quản lý giải đấu và công cụ hiển thị overlay livestream đồng bộ thời gian thực qua WebSocket cho OBS Studio / vMix, phục vụ phát sóng trực tiếp các giải đấu đạt tổng hơn 10.000 lượt xem.',
        'Phối hợp thiết kế gói đồ họa truyền hình và trực tiếp vận hành kỹ thuật phát sóng, rèn luyện khả năng phối hợp nhóm và xử lý sự cố nhanh dưới áp lực thời gian thực.',
      ],
      en: [
        'Built tournament management web apps and real-time WebSocket livestream overlay tools for OBS Studio / vMix, powering live broadcasts reaching 10,000+ cumulative views.',
        'Collaborated on broadcast graphics and operated live-streaming production, strengthening team coordination and rapid troubleshooting under real-time pressure.',
      ],
    },
  },
];

export const EDUCATION = {
  school: {
    vi: 'Đại học Công nghiệp TP. Hồ Chí Minh (IUH)',
    en: 'Industrial University of Ho Chi Minh City (IUH)',
  },
  major: {
    vi: 'Ngành Kỹ thuật Phần mềm (Dự kiến tốt nghiệp 06/2027)',
    en: 'B.Eng. in Software Engineering (Expected 06/2027)',
  },
  period: '09/2023 – 06/2027',
  classCode: 'DHKTPM19ATT',
  highlights: {
    vi: [
      'GPA: 3.1/4.0',
      'Ngôn ngữ: Tiếng Việt (bản ngữ), Tiếng Anh (đọc hiểu tài liệu kỹ thuật)',
    ],
    en: [
      'GPA: 3.1/4.0',
      'Languages: Vietnamese (Native), English (technical reading)',
    ],
  },
};
