
export interface Project {
  id: string;
  year: string;
  name: string;
  category: ProjectCategory;
  challenge: string;
  solution: string;
  techStack: string[];
  CaseStudy?: string;
  sourceUrl?: string;
  previewImage?: string;
}

export enum ProjectCategory {
  ALL = 'All',
  FULLSTACK = 'Fullstack',
  // AUTOMATION = 'Automation',
}

export const ARCHIVE_PROJECTS: Project[] = [
  {
    id: '01',
    year: '2025',
    name: 'OnlyFood Agriculture Research & Marketing System (OFARM)',
    category: ProjectCategory.FULLSTACK,
    challenge: 'Small-scale farmers faced unpredictable climate conditions and market pressures, leading to blind planting decisions and financial losses from oversupply. Additionally, government agencies lacked real-time data to monitor crop distribution and inform policy.',
    solution: 'Developed a minimum viable product (MVP) featuring interactive dashboards, geospatial farm mapping, and role-based access control . The system integrates AI-driven data storage via n8n workflows to provide crop recommendations and market trend analysis .',
    techStack: ['React(TSX)', 'Tailwind CSS', 'Inertia JS', 'Laravel 12', 'MySQL', 'Leaflet JS', 'Spatie Permissions', 'Shadcn UI', 'N8N', 'LEMP Stack (Linux, Nginx, MySQL, PHP)'],
    CaseStudy: '/OnlyFood-Case-Study.pdf',
    previewImage: '/only-food.png'
  },
  {
    id: '02',
    year: '2025',
    name: 'Private File Hosting Platform',
    category: ProjectCategory.FULLSTACK,
    challenge: 'Creating a secure, private file management system that could operate efficiently on low-spec hardware without exposing the server to public IP risks.',
    solution: 'Deployed a full-stack environment on a custom-configured LEMP stack using Tailscale VPN to create an encrypted mesh network between devices. The platform features a responsive UI for both desktop and mobile, ensuring cross-device accessibility.',
    techStack: ['Ubuntu Linux', 'Tailscale VPN', 'React(TSX)', 'Tailwind CSS', 'Inertia JS', 'Laravel 12', 'MySQL', 'Leaflet JS', 'Spatie Permissions', 'Shadcn UI', 'N8N', 'LEMP Stack (Linux, Nginx, MySQL, PHP)'],
    CaseStudy: '/Private-File-Hosting-Platform-with-Modern-Web-Stack-and-VPN-Security.pdf',
    previewImage: '/private.png'
  },
  {
    id: '03',
    year: '2025',
    name: 'Cangbagsa Digital Barangay Information System (CDBIS)',
    category: ProjectCategory.FULLSTACK,
    challenge: 'Traditional manual operations led to data inaccuracies and slow service delivery, while residents lacked a transparent way to access barangay programs and project updates.',
    solution: 'Implemented a multi-role system with specialized modules for resident database management, project monitoring with budget tracking, and a public directory . The system includes analytics tools for demographic visualization and progress tracking for local projects.',
    techStack: ['React(TSX)', 'Tailwind CSS', 'Inertia JS', 'Laravel 12', 'MySQL', 'Spatie Permissions', 'Shadcn UI'],
    CaseStudy: '/CBDIS-User-Manual-Free.pdf',
    previewImage: '/CBIS.png'
  },
  // {
  //   id: '04',
  //   year: '2024',
  //   name: 'The Noir Gallery UI',
  //   category: ProjectCategory.UIUX,
  //   challenge: 'Creating an immersive, sensory digital experience for a high-end luxury watch brand that felt tactile yet digital.',
  //   solution: 'Developed a custom motion framework using Framer Motion and GLSL shaders to simulate luxury materials and smooth interactive transitions.',
  //   techStack: ['Figma', 'Next.js', 'Framer Motion', 'Three.js'],
  //   liveUrl: '#',
  //   previewImage: 'https://picsum.photos/seed/noir/400/300?grayscale'
  // },
  // {
  //   id: '05',
  //   year: '2022',
  //   name: 'Stellaris E-Commerce',
  //   category: ProjectCategory.LARAVEL,
  //   challenge: 'Refactoring a monolithic PHP application into a scalable distributed system to support seasonal traffic spikes of up to 500k concurrent users.',
  //   solution: 'Migrated to a Laravel Octane powered backend with horizontal scaling via AWS Fargate, resulting in 99.9% uptime during Black Friday.',
  //   techStack: ['Laravel Octane', 'AWS', 'MySQL Cluster'],
  //   sourceUrl: '#',
  //   previewImage: 'https://picsum.photos/seed/stellaris/400/300?grayscale'
  // },
  // {
  //   id: '06',
  //   year: '2024',
  //   name: 'Aura Smart Home Dashboard',
  //   category: ProjectCategory.REACT,
  //   challenge: 'Creating a unified dashboard for divergent IoT protocols with low-latency device status updates.',
  //   solution: 'Integrated MQTT protocol with React State management for instantaneous feedback on device actions across the local network.',
  //   techStack: ['React Native', 'MQTT', 'Node.js'],
  //   liveUrl: '#',
  //   previewImage: 'https://picsum.photos/seed/aura/400/300?grayscale'
  // }
];
