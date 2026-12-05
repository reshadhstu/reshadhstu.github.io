// Everything text-based on the site lives here — edit this file to update content.

export const PROFILE = {
  name: 'Reshad Bin Kibria',
  short: 'RESHAD',
  title: 'Technical Director · Lead Unity Developer',
  roles: ['Technical Director', 'Lead Unity Developer', 'Problem Solver', 'Project Architect', 'Optimization Hunter', 'Team Builder'],
  avatar: 'https://static.wixstatic.com/media/fff274_c5b299c2a9084c938f1109e3dae88b4b~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/avatar.jpg',
  email: 'reshad.hstu@gmail.com',
  phone: '+880 1712 527577',
  location: 'Dhaka, Bangladesh',
  cv: './Reshad-Bin-Kibria-CV.pdf',
  links: {
    linkedin: 'https://www.linkedin.com/in/reshadhstu/',
    github: 'https://github.com/reshadhstu',
    youtube: 'https://www.youtube.com/@AlienideInteractive',
    stackoverflow: 'https://stackoverflow.com/users/3051198',
  },
};

export const STATS = [
  { to: 120, suffix: 'M+', label: 'Studio downloads', color: '#00f0ff' },
  { to: 12, suffix: '+', label: 'Years in Unity', color: '#ff2bd6' },
  { to: 40, suffix: '+', label: 'Projects shipped', color: '#ffd84d' },
  { to: 20, suffix: '+', label: 'Brand clients', color: '#39ff88' },
];

export const BADGES = [
  { icon: '🏆', title: 'Commward 2018', sub: '6 awards · Bijoy Itihas AR' },
  { icon: '🎓', title: 'Unity Certified', sub: 'Associate Game Developer' },
  { icon: '👥', title: 'Teams of 6–15', sub: 'Engineers led & mentored' },
  { icon: '⚡', title: 'Up to 30% faster', sub: 'Runtime performance gains' },
];

// What I'm usually brought in for
export const SPECIALTIES = [
  { icon: '🏗️', title: 'Project architecture', text: 'Scalable, modular Unity codebases that survive years of live updates and big teams.', color: '#00f0ff' },
  { icon: '⚡', title: 'Code optimization', text: 'Hunting crashes, ANRs, GC spikes and memory leaks — up to 30% faster runtime.', color: '#ffd84d' },
  { icon: '🧭', title: 'Team & project management', text: 'Leading 6–15 engineers, planning roadmaps and shipping on time.', color: '#ff2bd6' },
  { icon: '🤝', title: 'Recruiting & mentoring', text: 'Hiring pipelines, onboarding and growing developers into senior roles.', color: '#39ff88' },
  { icon: '🎮', title: 'Gameplay & Unity UI', text: 'Game feel, mechanics, polished UI/UX and custom editor tools.', color: '#8b5cff' },
  { icon: '🥽', title: 'XR, WebGL & AI', text: 'AR/VR experiences, WebGL builds and deep-learning powered installations.', color: '#ff7a2b' },
];

export const FEATURED = [
  {
    title: 'Tic Tac Toe Glow', metric: '100M+', metricLabel: 'downloads · 4.2★ · 890K reviews', glyph: '❌⭕', color: '#00f0ff',
    img: 'https://play-lh.googleusercontent.com/NuAwoB2IC_mtTvAAXYKastTfhwp7UPX0QlHnBPf6IelCiTgGXKkm70_IMNXwCbgdSGqhd2m_Mrx3zPEshTHO6C4=w720',
    text: 'Flagship title on Google Play, App Store, Honor & Xiaomi. As Technical Director I own the tech roadmap end to end.',
    tags: ['Unity', 'Architecture', 'Optimization', 'AppLovin MAX'],
    link: 'https://play.google.com/store/apps/details?id=com.arcsys.tictactoe',
    big: true,
    points: [
      ['Architecture', 'Scalable structure for a large, long-running Unity codebase'],
      ['Stability', 'Crash, ANR & memory fixes across a large codebase'],
      ['Monetization', 'Shift to rewarded video for a better player experience'],
      ['Data', 'Revenue & analytics pipeline powering growth dashboards'],
    ],
  },
  {
    title: 'Spot It', metric: '10M+', metricLabel: '4.3★', glyph: '🔍', color: '#ff2bd6',
    img: 'https://play-lh.googleusercontent.com/4YhrgIYlskpJkNHILmvXvF2hLIH_W38efU3-7GyurYuWE35i3qZ-z8O27Kkv3QOp_wep32SxAZEwSAVooMompGY=w720',
    text: 'Find-the-difference puzzler. Built the level system, hints, animations and monetization flows.',
    tags: ['Puzzle', 'Unity', 'LiveOps'],
  },
  {
    title: 'Air Hockey Glow', metric: '500K+', metricLabel: '4.6★', glyph: '🏒', color: '#39ff88',
    img: 'https://play-lh.googleusercontent.com/g_2cdJm2HS21I_h--T3yyWYEvmpuljqFAjSEv4ahiVAZRR_bf2253g34gUSHbw9L4WZrcd_HWl3apLv_eCqu=w720',
    text: 'Neon 2-player air hockey. Physics tuning, gameplay feel and device performance.',
    tags: ['Physics', 'Local MP', 'Optimization'],
  },
  {
    title: 'myClassmate', metric: '1M+', metricLabel: 'ITC Classmate', glyph: '🎓', color: '#ffd84d',
    text: '48 skill games for kids with avatars and leaderboards. Led a 5–8 person Unity team, shipped on time.',
    tags: ['EdTech', 'Team Lead', 'Gamification'],
  },
  {
    title: 'bKash AI Photo Booth', metric: 'AI', metricLabel: 'Unity + Python', glyph: '🤖', color: '#8b5cff',
    text: 'Real-time face swap with your favourite hero, served via FastAPI and an Inswapper model, with QR download.',
    tags: ['Deep Learning', 'FastAPI', 'Kiosk'],
  },
];

export const EXPERIENCE = [
  {
    role: 'Technical Director', org: 'GravitySoft OÜ', where: 'Tallinn, Estonia · Remote', when: '2025 — Now', color: '#00f0ff',
    text: 'Lead tech for a 120M+ download portfolio. Architecture, optimization, monetization and mentoring devs into senior roles.',
    wins: ['Flagship Tic Tac Toe Glow: 100M+ downloads, 4.0★+ worldwide', 'Cut crashes, ANRs & memory issues across a large Unity codebase', 'Refined hiring & onboarding with HR'],
  },
  {
    role: 'Senior Consultant (Unity)', org: 'TECHVED', where: 'Remote', when: '2024 — 2025', color: '#ff2bd6',
    text: 'Led the team that shipped myClassmate (1M+). Set up Unity guidelines, workflows and hiring.',
    wins: ['48 educational mini-games shipped on time', 'Team of 5–8 Unity developers'],
  },
  {
    role: 'Lead Unity Developer', org: 'Alienide Interactive', where: 'Dhaka, Bangladesh', when: '2014 — 2025', color: '#8b5cff',
    text: '40+ projects across games, AR/VR, simulations, ML and robotics for BAT, Telenor, Unilever, Axiata & more.',
    wins: ['Architected internal engine tools & custom editors', '20+ international & local brand clients', 'Mentored programmers, ML engineers and artists'],
  },
  {
    role: 'System Analyst', org: 'Jahangirnagar University', where: 'Dhaka, Bangladesh', when: '2014 — Now', color: '#ffd84d',
    text: 'Design and maintain university information systems; built result-processing tools for 500+ datasets.',
    wins: [],
  },
  {
    role: 'Assistant Programmer (MIS)', org: 'Concord Group', where: 'Dhaka, Bangladesh', when: '2013 — 2014', color: '#39ff88',
    text: 'ERP security hardening and 60–80% faster image loading; automated client messaging.',
    wins: [],
  },
  {
    role: 'Software Engineer', org: 'EERT Ltd', where: 'Dhaka, Bangladesh', when: '2013', color: '#ff7a2b',
    text: 'Real-time tank, driving, ATGM and mining training simulators for the Bangladesh Army in UDK.',
    wins: [],
  },
  {
    role: 'B.Sc. Computer Science & Engineering', org: 'HSTU', where: 'Dinajpur, Bangladesh', when: '2008 — 2012', color: '#93a4b8',
    text: 'Hajee Mohammad Danesh Science and Technology University.',
    wins: [], edu: true,
  },
];

// Radar chart (0–100)
export const RADAR = [
  ['Architecture', 95],
  ['Optimization', 93],
  ['Gameplay', 90],
  ['Unity UI', 88],
  ['Leadership', 92],
  ['XR / AR / VR', 85],
  ['AI / ML', 70],
  ['Multiplayer', 60],
];

export const SKILL_GROUPS = [
  { title: 'Engines & Code', color: '#00f0ff', items: ['Unity', 'C#', 'C++', 'Unreal Engine', 'Cocos Creator', 'Python', 'JavaScript'] },
  { title: 'Unity Stack', color: '#ff2bd6', items: ['Extenject', 'UniTask', 'DOTween', 'PrimeTween', 'DOTS', 'Unity Test Framework', 'Custom Editors'] },
  { title: 'Platforms', color: '#8b5cff', items: ['Android', 'iOS', 'PC', 'WebGL', 'AR (Vuforia, AR Foundation)', 'VR (Vive, Oculus)', 'Facebook Instant'] },
  { title: 'Services & SDKs', color: '#ffd84d', items: ['Firebase', 'AppLovin MAX', 'Play Games Services', 'Game Center', 'Photon', 'FastAPI', 'OpenCV'] },
  { title: 'Ways of Working', color: '#39ff88', items: ['SOLID', 'Agile / Scrum', 'TDD', 'Git', 'Jira', 'Notion', 'Azure DevOps'] },
];

export const CLIENTS = ['British American Tobacco', 'Grameenphone (Telenor)', 'Robi Axiata', 'Banglalink (Orascom)', 'Unilever', 'bKash', 'Bata', 'Akij Foods', 'ASUS', 'TVS Apache', 'ICT Division', 'ITC Classmate', 'Evaly', 'QUBEE', 'Pran', 'Bangladesh Army'];
