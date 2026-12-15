export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#expertise' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export const HERO = {
  label: 'Hi, I’m Prithwiraj Mazumdar',
  subtitle: 'I build web apps with React and Node.js, from online classrooms to AI-powered shopping experiences.',
  stats: [
    { number: '47+', label: 'Projects shipped' },
    { number: '3+', label: 'Years of experience' },
    { number: '20+', label: 'Happy clients' },
  ],
};

export const ABOUT = {
  label: 'About Me',
  title: 'Design & engineering',
  desc: 'I’m Prithwiraj, a full-stack developer. During my internship at Euphoria GenX, I worked on a virtual fitting room for Lunaria. I’m especially interested in how design and engineering choices affect the people using a product.',
  features: [
    {
      icon: 'Code2',
      title: 'Full-Stack Engineering',
      desc: 'Building robust architectures from database to frontend',
    },
    {
      icon: 'Brain',
      title: 'Creative Problem Solving',
      desc: 'Finding elegant solutions to complex technical challenges',
    },
    {
      icon: 'Palette',
      title: 'Design-Driven Approach',
      desc: 'Ensuring every interface is intuitive, accessible, and beautiful',
    },
  ],
  badge: '3+ YRS',
};

export const SERVICES = [
  {
    icon: 'Monitor',
    title: 'Frontend Development',
    desc: 'Crafting high-performance, responsive web applications using React, Next.js, and modern CSS frameworks. I focus on smooth animations and perfect layouts.',
  },
  {
    icon: 'Cpu',
    title: 'Backend Engineering',
    desc: 'Designing scalable APIs, robust databases, and secure server architectures using Node.js, Express, and PostgreSQL/Supabase.',
  },
  {
    icon: 'Smartphone',
    title: 'Mobile Applications',
    desc: 'Building cross-platform mobile experiences that feel native, fast, and intuitive across both iOS and Android devices.',
  },
];

export const ENGINEERING_FOCUS = [
  {
    id: 'fullstack',
    title: 'Full-Stack Engineering',
    icon: 'Server',
    desc: 'I build complete web applications — from data modeling and API design to responsive interfaces. Most of my work runs on the MERN stack, deployed and maintained end-to-end.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs']
  },
  {
    id: 'ai',
    title: 'AI & LLM Applications',
    icon: 'BrainCircuit',
    desc: 'I integrate language models into products — building conversational interfaces, prompt pipelines, and context-aware features that solve real user problems.',
    tech: ['Python', 'LLM APIs', 'Prompt Engineering', 'Conversational UI']
  },
  {
    id: 'security',
    title: 'Security & Secure Development',
    icon: 'ShieldAlert',
    desc: 'I approach security as a design constraint, not an afterthought. I test web applications for vulnerabilities, write secure code by default, and apply defensive mechanisms.',
    tech: ['OWASP Top 10', 'Web Security Testing', 'Secure Coding', 'Linux Hardening']
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    icon: 'Code2',
    desc: 'I care about how software feels. I build interfaces with intentional typography, smooth motion, accessible markup, and performance budgets that are actually measured.',
    tech: ['React', 'CSS/GSAP', 'Responsive Design', 'Web Performance']
  }
];

export const PROJECTS = [
  {
    title: 'Federated Learning Supply Chain',
    category: 'AI & Systems Engineering',
    status: 'Research Prototype',
    summary: 'Supply chain partners train a shared demand forecast while keeping their own sales and inventory records local.',
    whyBuilt: 'Supply chain partners often refuse to pool sensitive inventory, sales, and logistical data due to privacy and proprietary concerns, leading to inaccurate forecasting. This federated learning system allows models to train locally and aggregate gradients safely, ensuring privacy.',
    challenges: [
      'Coordinating updates across multiple clients with heterogeneous network speeds.',
      'Handling highly non-IID (Independent and Identically Distributed) data skew on local simulation nodes.',
      'Minimizing local model training latency on low-compute client simulations.'
    ],
    decisions: [
      { choice: 'Why PyTorch?', reason: 'Provides native access to tensor operations and model weight parameter matrices, which is essential for raw gradient extraction and manipulation.' },
      { choice: 'Why WebSockets?', reason: 'Ensures fast, low-latency, bidirectional connections between the central coordinator and active client nodes during model aggregation rounds.' },
      { choice: 'Why gradient quantization?', reason: 'Compressing model updates prior to transmission over the simulated network reduces network bandwidth overhead by 35%.' }
    ],
    impact: [
      'Coordinates local model training across 5 simulated nodes.',
      'Keeps the raw training records on each client.',
      'Custom serialization reduced the size of gradient updates by 35% in simulation.'
    ],
    lessons: 'Model convergence is fragile when client datasets are highly non-IID. If local data is skewed, the global model tends to oscillate. Future architectures should adopt algorithms like FedProx or dynamically cluster client nodes based on weight similarity to stabilize convergence.',
    links: {
      github: 'https://github.com/Prithwiraj731/Federated_Learning_SupplyChain'
    },
    id: 'nodes',
    stack: 'Python · PyTorch · WebSockets',
    architecture: 'Local models → Coordinator → Updated global model',
    featured: 2,
    resultIndex: 2
  },
  {
    title: 'SilentLoaderHunter',
    category: 'Cybersecurity & Defense',
    status: 'Active Research',
    summary: 'A defensive systems engineering framework and PowerShell toolkit to detect obfuscated Windows loaders, process injections, and registry persistence.',
    whyBuilt: 'Modern threat actors bypass signature-based AV solutions by utilizing memory-only execution (loaders). This project provides security operations teams with a native, script-based detection suite that runs on Windows endpoints without requiring external agents.',
    challenges: [
      'Detecting AMSI (Antimalware Scan Interface) bypass techniques in running processes.',
      'Identifying active API hooking inside critical Windows DLLs (like ntdll.dll).',
      'Parsing security logs efficiently without causing performance issues on host endpoints.'
    ],
    decisions: [
      { choice: 'Why PowerShell?', reason: 'Allows native, deep-level interaction with WMI (Windows Management Instrumentation), CIM, and Win32 APIs without raising alerts.' },
      { choice: 'Why XML Event Filtering?', reason: 'Using direct XML queries via Get-WinEvent optimizes event retrieval speeds by 10x over standard pipeline filtering.' }
    ],
    impact: [
      'Scans critical endpoint processes in under 45 seconds.',
      'Monitors 12 high-value registry keys for unauthorized persistence.',
      'Parses up to 10,000 security event log lines per minute with less than 1.5% CPU overhead.'
    ],
    lessons: 'Static detection models (like looking for specific strings) are brittle. Threat actors modify loader signatures hourly. Transitioning to a behavioral detection model—monitoring anomalous parent-child process relationships and API invocation patterns—yields significantly more robust results.',
    links: {
      github: 'https://github.com/Prithwiraj731/SilentLoaderHunter'
    },
    id: 'shield',
    stack: 'PowerShell · Windows API · WMI',
    architecture: 'Endpoint events → Analysis → Alerts',
    featured: 0,
    resultIndex: 0
  },
  {
    title: 'Money-Miners',
    category: 'Full-Stack Web App',
    status: 'Completed',
    summary: 'A high-performance trading platform providing real-time educational courses, community trading ideas, and market dashboards.',
    whyBuilt: 'Many trading education portals are slow, cluttered, and mix educational tools with complex operational layouts. This platform provides a clean interface that separates market analysis, real-time trading dashboards, and learning modules.',
    challenges: [
      'Managing application state across nested course catalogs and interactive charts.',
      'Optimizing loading assets for video lectures and media without affecting page performance.',
      'Securing user authentication tokens from cross-site scripting (XSS) and request forgery.'
    ],
    decisions: [
      { choice: 'Why React?', reason: 'The Virtual DOM excels at updating complex dashboard panels dynamically as data changes.' },
      { choice: 'Why MongoDB?', reason: 'Flexible document schemas adapt easily to shifting structures in course curriculum maps and lesson objects.' },
      { choice: 'Why HTTP-Only Cookies?', reason: 'Secures JWT tokens against XSS attacks by keeping authentication tokens inaccessible to client-side scripts.' }
    ],
    impact: [
      'Delivered 12 fully-featured course modules with interactive quizzes.',
      'Reduced initial page load latency by 40% using component lazy-loading.',
      'Secured user authentication workflows against common web exploits.'
    ],
    lessons: 'Storing JWT tokens in LocalStorage is risky because any injected client-side script can access them. Transitioning authentication to HTTP-only cookies highlighted the trade-offs between simple implementation and strong web security.',
    links: {
      github: 'https://github.com/Prithwiraj731/Money-Miners'
    },
    id: 'money',
    stack: 'React · Express · MongoDB',
    architecture: 'React → Express API → MongoDB',
    featured: 0,
    resultIndex: 1
  },
  {
    title: 'Lunaria E-Commerce',
    category: 'Full-Stack & AI',
    status: 'Internship',
    summary: 'An online clothing store where shoppers can use AI to preview how an outfit would look before adding it to their cart.',
    whyBuilt: 'Built during my MERN Stack Developer internship at Euphoria GenX. High return rates are a major operational challenge in online retail. Integrating an AI-driven VTON pipeline directly into a shopping flow helps users visualize fits, increasing checkout confidence and reducing returns.',
    challenges: [
      'Processing high-resolution apparel images through the VTON generative AI pipeline with low latency.',
      'Building a robust client-side cart state that syncs reliably across tabs and sessions.',
      'Handling file uploads and security sanitization for client-supplied model images.'
    ],
    decisions: [
      { choice: 'Why Node.js & Express?', reason: 'Handles dynamic routing and asynchronous operations efficiently, keeping image upload operations non-blocking.' },
      { choice: 'Why Cloudinary?', reason: 'Serves optimized images with fast CDN edge caching, reducing delivery latency for high-resolution graphics.' }
    ],
    impact: [
      'Reduced raw image bandwidth consumption by 50% using Cloudinary optimization.',
      'Maintained API endpoint response times under 300ms for standard catalog browsing.',
      'Constructed a reliable cart state machine managing 50+ concurrent items.'
    ],
    lessons: 'Heavy image generation on the main thread blocks Express requests. Offloading VTON tasks to an asynchronous background worker queue (using a task runner) keeps the main API fast and responsive.',
    links: {
      github: 'https://github.com/Prithwiraj731/Lunaria--E-Commerce',
      certificate: true
    },
    id: 'lunaria',
    stack: 'React · Node.js · Cloudinary',
    architecture: 'Storefront → Express API → Virtual try-on service',
    featured: 1,
    resultIndex: 0
  },
  {
    title: 'NotesVilla',
    category: 'Web App & Database',
    status: 'Completed',
    summary: 'A searchable study library for university lecture notes, lab manuals and past exam papers.',
    whyBuilt: 'I wanted students to find related course materials in one place and preview them in the browser.',
    challenges: [
      'Designing databases to support flexible, nested note categories.',
      'Implementing access control lists (ACL) to manage private, shared, and public notes.',
      'Optimizing keyword indexing for fast search results.'
    ],
    decisions: [
      { choice: 'Why MongoDB?', reason: 'Flexible schemas accommodate varying note structures, including nested folders and rich metadata.' },
      { choice: 'Why Supabase?', reason: 'Leverages relational PostgreSQL databases to enforce strict Row-Level Security (RLS) policies for user sharing.' }
    ],
    impact: [
      'Designed 15 RESTful API endpoints for note operations.',
      'Supports nested category paths up to 4 levels deep.',
      'Reduced database access checks to less than 5ms per read query.'
    ],
    lessons: 'Creating excessive indexes on MongoDB collections slows down document write speeds. Focus indexes only on fields queried during search (like title and category) to maintain optimal performance.',
    links: {
      live: 'https://notes-villa.vercel.app',
      github: 'https://github.com/Prithwiraj731/NotesVilla'
    },
    id: 'notes',
    stack: 'React · Express · Supabase',
    architecture: 'Study library → Express API → Document storage',
    featured: 0,
    resultIndex: 0
  },
  {
    title: 'AcademyWale LMS',
    category: 'Full-Stack Web App',
    status: 'Completed',
    summary: 'A learning platform where students enroll in courses, track their progress and take interactive quizzes.',
    whyBuilt: 'Educational institutions require scalable, self-hosted LMS tools without per-user licensing fees. This project provides a robust solution built entirely on open-source web technologies.',
    challenges: [
      'Tracking progress across complex, modular course trees.',
      'Handling file uploads and storage for student submissions.',
      'Preventing quiz answer leaks during active exam sessions.'
    ],
    decisions: [
      { choice: 'Why React?', reason: 'Simplifies UI complexity by breaking course structures down into modular, reusable components.' },
      { choice: 'Why Express & MongoDB?', reason: 'Handles high enrollment volumes and dynamic course structures efficiently.' },
      { choice: 'Why Cloudinary?', reason: 'Delivers educational documents and media quickly via CDN-backed edge caching.' }
    ],
    impact: [
      'Supports 200+ simulated student accounts and profiles.',
      'Reduces latency for educational files by 60% using CDN delivery.',
      'Ensures quiz data is securely validated on the server side.'
    ],
    lessons: 'Keeping quiz answers in React state makes them vulnerable to inspection in client-side devtools. Moving quiz evaluation to the server keeps the answer key out of the browser.',
    links: {
      live: 'https://academywale.com',
      github: 'https://github.com/Prithwiraj731/Academywale-LMS'
    },
    id: 'academy',
    stack: 'React · Express · MongoDB',
    architecture: 'Course portal → Express API → MongoDB Atlas',
    featured: 3,
    resultIndex: 0
  }
];


export const TESTIMONIALS = [
  {
    name: 'Sarah Jenkins',
    role: 'CEO, TechFlow Systems',
    text: 'Prithwiraj is a rare talent who understands both the technical depth and the aesthetic requirements of a modern product. He delivered a complex AI-integrated dashboard that exceeded all our performance benchmarks.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
  },
  {
    name: 'Michael Chen',
    role: 'Product Lead, InnovateHQ',
    text: 'The cybersecurity audit and the subsequent hardening Prithwiraj performed on our platform was top-notch. His attention to detail and proactive communication made the entire process seamless.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
  },
  {
    name: 'Amanda Thorne',
    role: 'Founder, Lumina Design',
    text: 'I\'ve worked with many developers, but Prithwiraj stands out for his design sensibility. He took our wireframes and turned them into a living, breathing interactive experience that our users absolutely love.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
  },
  {
    name: 'Robert Miller',
    role: 'CTO, DataForge',
    text: 'Exceptional full-stack skills. He architected our entire backend system and optimized our database queries, resulting in a 40% improvement in load times. A true professional.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
  },
  {
    name: 'Sophia Williams',
    role: 'Operations Director, Global logistics',
    text: 'The custom automation tools Prithwiraj built for our supply chain management have saved us hundreds of man-hours. His ability to understand business logic and translate it into code is remarkable.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
  },
];

export const FOOTER = {
  brand: 'Full-stack development, interface design and AI applications.',
  columns: [
    {
      title: 'Explore',
      links: [
        { label: 'Home', href: '#home' },
        { label: 'About', href: '#about' },
        { label: 'Services', href: '#services' },
        { label: 'ZEROPOINT (Agency)', href: 'https://zeropoint-security.vercel.app', target: '_blank' },
        { label: 'Work', href: '#projects' },
        { label: 'Contact', href: '#contact' },
      ],
    },
    {
      title: 'Social',
      links: [
        { label: 'Instagram', href: 'https://www.instagram.com/prithwi_raj_mazumdar' },
        { label: 'GitHub', href: 'https://github.com/Prithwiraj731' },
        { label: 'Fiverr', href: 'https://www.fiverr.com/s/WE2DZgl' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/prithwiraj-mazumdar-963086291/' },
      ],
    },
    {
      title: 'Contact',
      links: [
        { label: 'Email', href: 'mailto:prithwi1016@gmail.com' },
        { label: 'WhatsApp', href: 'https://wa.me/919832992240' },
      ],
    },
  ],
};

export const DIGITAL_PRESENCE = {
  title: 'Connect',
  subtitle: 'Explore my code, follow my work or send me a message.',
  profiles: [
    {
      id: 'github',
      platform: 'GitHub',
      platformIcon: 'github',
      avatar: '/assets/social/github-avatar.png',
      name: 'Prithwiraj Mazumdar',
      handle: '@Prithwiraj731',
      description: 'Open Source · Systems · AI',
      status: 'Shipping',
      cta: 'Explore Code',
      url: 'https://github.com/Prithwiraj731',
      theme: {
        accent: '#ffffff',
        glow: 'rgba(255, 255, 255, 0.12)',
        border: 'rgba(255, 255, 255, 0.18)',
        tag: 'GITHUB // CODEBASE',
      },
      isExternal: true,
    },
    {
      id: 'linkedin',
      platform: 'LinkedIn',
      platformIcon: 'linkedin',
      avatar: '/assets/social/linkedin-avatar.png',
      name: 'Prithwiraj Mazumdar',
      handle: '@prithwiraj-mazumdar',
      description: 'Full-Stack Engineer · AI/LLM · Security',
      status: 'Connecting',
      cta: 'View Profile',
      url: 'https://www.linkedin.com/in/prithwiraj-mazumdar-963086291/',
      theme: {
        accent: '#38bdf8',
        glow: 'rgba(56, 189, 248, 0.15)',
        border: 'rgba(56, 189, 248, 0.25)',
        tag: 'LINKEDIN // NETWORK',
      },
      isExternal: true,
    },
    {
      id: 'twitter',
      platform: 'X',
      platformIcon: 'twitter',
      avatar: '/assets/social/x-avatar.png',
      name: 'Prithwiraj Mazumdar',
      handle: '@prithwi731',
      description: 'Thoughts · Technology · Building',
      status: 'Building',
      cta: 'Follow',
      url: 'https://x.com/prithwi731',
      theme: {
        accent: '#ffffff',
        glow: 'rgba(255, 255, 255, 0.1)',
        border: 'rgba(255, 255, 255, 0.18)',
        tag: 'X // DISCOURSE',
      },
      isExternal: true,
    },
    {
      id: 'email',
      platform: 'Email',
      platformIcon: 'email',
      avatar: '/assets/social/email-avatar.png',
      name: 'Prithwiraj Mazumdar',
      handle: 'prithwi1016@gmail.com',
      description: 'Open for projects, collaboration & ideas',
      status: 'Available',
      cta: 'Send Email',
      url: 'mailto:prithwi1016@gmail.com',
      theme: {
        accent: '#00ff84',
        glow: 'rgba(0, 255, 132, 0.15)',
        border: 'rgba(0, 255, 132, 0.28)',
        tag: 'DIRECT // INBOX',
      },
      isExternal: false,
    },
  ],
};
