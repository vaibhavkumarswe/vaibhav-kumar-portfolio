export interface Profile {
  name: string;
  title: string;
  roles: string[];
  location: string;
  bio: string;
  resumeUrl: string;
  avatar: string;
  tagline: string;
}

export interface Links {
  github: string;
  linkedin: string;
  twitter: string;
  leetcode: string;
  email: string;
  phone: string;
}

export interface TechSkill {
  name: string;
  category: string;
  proficiency: number;
  icon: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string[];
  technologies: string[];
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
  imageUrl?: string;
  featured: boolean;
  category: string[];
  status: "completed" | "in-progress" | "planning";
}

export interface SEOData {
  siteName: string;
  title: string;
  description: string;
  keywords: string[];
  ogImage: string;
  twitterHandle: string;
}

export const siteData = {
  profile: {
    name: "Vaibhav Kumar",
    title: "Full-Stack Developer & AI Enthusiast",
    roles: [
      "Full-Stack Developer",
      "AI Engineer",
      "UI/UX Designer",
      "Problem Solver",
    ],
    location: "Hyderabad, India",
    bio: "Passionate full-stack developer with 4+ years of experience building scalable web applications and AI-powered solutions. I love creating beautiful, functional interfaces and solving complex problems with code.",
    resumeUrl: "/resume.pdf",
    avatar: "/avatar.jpg",
    tagline: "Building the future, one line of code at a time",
  } as Profile,
  
  contact: {
    email: "hello@vaibhavkumar.dev",
    phone: "+91 555 123 4567",
    location: "Hyderabad, India",
  },

  links: {
    github: "https://github.com/vaibhavkumar",
    linkedin: "https://linkedin.com/in/vaibhavkumar",
    twitter: "https://twitter.com/vaibhavkumar",
    leetcode: "https://leetcode.com/vaibhavkumar",
    email: "vaibhav@example.com",
    phone: "+91 555 123 4567",
  } as Links,

  techStack: [
    { name: "React", category: "Frontend", proficiency: 95, icon: "⚛️" },
    { name: "TypeScript", category: "Language", proficiency: 90, icon: "🔷" },
    { name: "Node.js", category: "Backend", proficiency: 85, icon: "🟢" },
    { name: "Python", category: "Language", proficiency: 88, icon: "🐍" },
    { name: "Next.js", category: "Framework", proficiency: 92, icon: "▲" },
    { name: "TailwindCSS", category: "Styling", proficiency: 94, icon: "🎨" },
    { name: "PostgreSQL", category: "Database", proficiency: 80, icon: "🐘" },
    { name: "Docker", category: "DevOps", proficiency: 75, icon: "🐳" },
    { name: "AWS", category: "Cloud", proficiency: 78, icon: "☁️" },
    { name: "GraphQL", category: "API", proficiency: 82, icon: "📊" },
    { name: "MongoDB", category: "Database", proficiency: 85, icon: "🍃" },
    { name: "Redis", category: "Cache", proficiency: 77, icon: "🔴" },
  ] as TechSkill[],

  experience: [
    {
      id: "1",
      title: "Senior Full-Stack Developer",
      company: "TechCorp Inc.",
      location: "San Francisco, CA",
      startDate: "2022-01",
      endDate: "Present",
      description: [
        "Led development of AI-powered analytics dashboard serving 50K+ users",
        "Architected microservices infrastructure reducing API response time by 40%",
        "Mentored 3 junior developers and established code review best practices",
      ],
      technologies: ["React", "Node.js", "PostgreSQL", "AWS", "Docker"],
    },
    {
      id: "2",
      title: "Frontend Developer",
      company: "StartupXYZ",
      location: "Remote",
      startDate: "2020-06",
      endDate: "2021-12",
      description: [
        "Built responsive web applications using React and TypeScript",
        "Implemented real-time features with WebSocket and Redux",
        "Collaborated with design team to create pixel-perfect UI components",
      ],
      technologies: ["React", "TypeScript", "Redux", "Styled Components"],
    },
  ] as Experience[],

  projects: [
    {
      id: "1",
      title: "AI Code Assistant",
      summary:
        "VSCode extension that helps developers write better code using AI",
      description:
        "A powerful VSCode extension that leverages machine learning to provide intelligent code suggestions, detect potential bugs, and optimize performance. Built with TypeScript and integrated with multiple AI models.",
      tech: ["TypeScript", "VSCode API", "OpenAI", "Node.js"],
      liveUrl:
        "https://marketplace.visualstudio.com/items?itemName=vaibhavkumar.ai-assistant",
      repoUrl: "https://github.com/vaibhavkumar/ai-code-assistant",
      imageUrl: "/projects/ai-assistant.jpg",
      featured: true,
      category: ["AI", "Developer Tools"],
      status: "completed",
    },
    {
      id: "2",
      title: "E-commerce Platform",
      summary:
        "Modern e-commerce solution with admin dashboard and payment integration",
      description:
        "Full-featured e-commerce platform with user authentication, product management, shopping cart, payment processing, and admin dashboard. Built with modern web technologies for optimal performance.",
      tech: ["Next.js", "Prisma", "Stripe", "Tailwind CSS", "PostgreSQL"],
      liveUrl: "https://shop-demo.vaibhavkumar.dev",
      repoUrl: "https://github.com/vaibhavkumar/ecommerce-platform",
      imageUrl: "/projects/ecommerce.jpg",
      featured: true,
      category: ["Web", "Full-Stack"],
      status: "completed",
    },
    {
      id: "3",
      title: "Real-time Chat App",
      summary: "WebSocket-based chat application with rooms and file sharing",
      description:
        "Real-time messaging application with support for multiple chat rooms, file sharing, emoji reactions, and user presence indicators. Features include message encryption and moderation tools.",
      tech: ["React", "Socket.io", "Express", "MongoDB", "Cloudinary"],
      liveUrl: "https://chat.vaibhavkumar.dev",
      repoUrl: "https://github.com/vaibhavkumar/realtime-chat",
      imageUrl: "/projects/chat-app.jpg",
      featured: false,
      category: ["Web", "Real-time"],
      status: "completed",
    },
  ] as Project[],

  seo: {
    siteName: "Vaibhav Kumar - Portfolio",
    title: "Vaibhav Kumar | Full-Stack Developer & AI Enthusiast",
    description:
      "Full-stack developer with 5+ years of experience building scalable web applications and AI-powered solutions. Specializing in React, TypeScript, and modern web technologies.",
    keywords: [
      "Full-Stack Developer",
      "React Developer",
      "TypeScript",
      "AI Engineer",
      "Web Development",
      "Software Engineer",
    ],
    ogImage: "/og-image.jpg",
    twitterHandle: "@vaibhavkumar",
  } as SEOData,

  stats: {
    yearsExperience: 5,
    projectsCompleted: 25,
    happyClients: 15,
    codingHours: 8000,
    awardsReceived: 12,
    githubStars: 2400,
  },

  awards: [
    {
      id: 1,
      title: "Developer of the Year",
      organization: "TechCorp Inc.",
      year: "2023",
      description:
        "Recognized for outstanding technical contributions and leadership",
    },
    {
      id: 2,
      title: "Innovation Award",
      organization: "StartupXYZ",
      year: "2020",
      description:
        "For developing breakthrough feature that increased user engagement by 300%",
    },
  ],

  games: [
    {
      id: "flappy-bird",
      title: "Flappy Bird Clone",
      description: "Classic flappy bird game built with HTML5 Canvas",
      tech: ["JavaScript", "Canvas API"],
    },
    {
      id: "snake",
      title: "Snake Game",
      description: "Retro snake game with modern twist",
      tech: ["TypeScript", "Canvas API"],
    },
    {
      id: "number-guess",
      title: "Number Guessing Game",
      description: "Logic-based number guessing with difficulty levels",
      tech: ["React", "TypeScript"],
    },
    {
      id: "typing-test",
      title: "Typing Speed Test",
      description: "Test your typing speed and accuracy",
      tech: ["React", "TypeScript"],
    },
    {
      id: "tetris",
      title: "Tetris",
      description: "Classic tetris game with modern controls",
      tech: ["TypeScript", "Canvas API"],
    },
  ],
  playgroundChallenges: [
    {
      id: "polyfill-call",
      title: "Implement Function.prototype.call",
      description: "Create a polyfill for the call method",
      type: "polyfill",
      difficulty: "medium",
    },
    {
      id: "debounce",
      title: "Debounce Function",
      description: "Implement a debounce utility function",
      type: "utility",
      difficulty: "easy",
    },
    {
      id: "stepper",
      title: "Stepper Component",
      description: "Build a multi-step form component",
      type: "component",
      difficulty: "medium",
    },
  ],
};
