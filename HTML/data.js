/**
 * Authentic Portfolio Data for Naman Kumar Pandey
 * Primary source of truth: Naman_Kumar_Pandey_Resume.pdf + existing portfolio assets.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: 'Naman Kumar Pandey',
    shortName: 'Naman Pandey',
    greeting: "Hi, I'm",
    badge: 'Open to Internship Opportunities',
    headline: 'Building Intelligent Solutions with AI & Code.',
    summary:
      'I am a highly motivated B.Tech student specializing in Artificial Intelligence & Machine Learning, with a strong foundation in programming, Data Structures & Algorithms, and modern web development. I am passionate about building AI-powered applications and solving real-world problems through technology. I am continuously expanding my expertise in AI, Machine Learning, and Software Development.',
    email: 'namanpandey9693@gmail.com',
    location: 'Vadodara, Gujarat, India',
    university: 'Parul University, Vadodara, Gujarat',
    degree: 'B.Tech – Artificial Intelligence & Machine Learning',
    graduation: 'Expected Graduation: 2029',
    languages: 'English (Professional), Hindi (Native)',
    avatar: 'img.1.jpeg',
    resumeUrl: 'assets/Naman_Kumar_Pandey_Resume.pdf',
    resumeFilename: 'Naman_Kumar_Pandey_Resume.pdf',
    githubUsername: 'namanpandey9693',
    leetcodeUsername: 'Naman_pandey_01',
    roles: [
      'AI/ML Enthusiast',
      'Aspiring Software Developer',
      'Problem Solver',
      'Web Developer'
    ],
    stats: [
      { count: 3, suffix: '', label: 'Core Projects', icon: 'fas fa-layer-group' },
      { count: 8, suffix: '', label: 'Certifications', icon: 'fas fa-certificate' },
      { count: 4, suffix: '', label: 'Hackathons & Events', icon: 'fas fa-trophy' }
    ],
    socials: [
      {
        name: 'GitHub',
        handle: '@namanpandey9693',
        url: 'https://github.com/namanpandey9693',
        icon: 'fab fa-github',
        brandClass: 'social-github'
      },
      {
        name: 'LinkedIn',
        handle: 'Naman Kumar Pandey',
        url: 'https://www.linkedin.com/in/naman-pandey-744313379',
        icon: 'fab fa-linkedin-in',
        brandClass: 'social-linkedin'
      },
      {
        name: 'LeetCode',
        handle: '@Naman_pandey_01',
        url: 'https://leetcode.com/u/Naman_pandey_01/',
        icon: 'fas fa-code',
        brandClass: 'social-leetcode'
      },
      {
        name: 'X (Twitter)',
        handle: '@its__nmn_01',
        url: 'https://x.com/its__nmn_01',
        icon: 'fab fa-x-twitter',
        brandClass: 'social-twitter'
      },
      {
        name: 'Instagram',
        handle: '@its_nmn__01',
        url: 'https://www.instagram.com/its_nmn__01?igsh=MW0yam9zN3h1aDhtMA==',
        icon: 'fab fa-instagram',
        brandClass: 'social-instagram'
      }
    ]
  },

  about: {
    subtitle: 'B.Tech (AI & ML) Student · Aspiring Software Developer',
    details: [
      { label: 'Location', value: 'Vadodara, Gujarat, India', icon: 'fas fa-map-marker-alt' },
      { label: 'University', value: 'Parul University', icon: 'fas fa-university' },
      { label: 'Graduation', value: 'Expected 2029', icon: 'fas fa-graduation-cap' },
      { label: 'Languages', value: 'English (Professional), Hindi (Native)', icon: 'fas fa-globe' }
    ],
    targetRoles: [
      {
        title: 'AI / ML Intern',
        desc: 'Building AI-powered applications and expanding practical expertise in Artificial Intelligence and Machine Learning.',
        icon: 'fas fa-brain'
      },
      {
        title: 'Software Developer Intern',
        desc: 'Applying C++, Python, and Data Structures & Algorithms to solve real-world engineering challenges.',
        icon: 'fas fa-terminal'
      },
      {
        title: 'Web Developer',
        desc: 'Creating structured, responsive, user-friendly interfaces with HTML5, CSS3, and JavaScript.',
        icon: 'fas fa-laptop-code'
      }
    ]
  },

  skillCategories: [
    {
      id: 'languages',
      title: 'Programming Languages',
      icon: 'fas fa-code',
      description: 'Core languages used across algorithmic problem solving, AI exploration, and web engineering.',
      items: [
        { name: 'C++', badge: 'C++', color: '#00d4ff' },
        { name: 'Python', icon: 'fab fa-python', color: '#3776ab' },
        { name: 'JavaScript', icon: 'fab fa-js', color: '#f7df1e' }
      ]
    },
    {
      id: 'web',
      title: 'Web Technologies',
      icon: 'fas fa-globe',
      description: 'Semantic markup and modern styling for clean, responsive web applications.',
      items: [
        { name: 'HTML5', icon: 'fab fa-html5', color: '#e34f26' },
        { name: 'CSS3', icon: 'fab fa-css3-alt', color: '#264de4' }
      ]
    },
    {
      id: 'concepts',
      title: 'Core Concepts',
      icon: 'fas fa-brain',
      description: 'Foundational computer science and intelligent systems principles.',
      items: [
        { name: 'Data Structures & Algorithms', icon: 'fas fa-sitemap', color: '#00d4ff' },
        { name: 'Artificial Intelligence', icon: 'fas fa-robot', color: '#7b2fff' },
        { name: 'Machine Learning', icon: 'fas fa-microchip', color: '#22c55e' }
      ]
    },
    {
      id: 'tools',
      title: 'Tools & Platforms',
      icon: 'fas fa-wrench',
      description: 'Version control, collaboration, and daily coding practice platforms.',
      items: [
        { name: 'Git', icon: 'fab fa-git-alt', color: '#f05032' },
        { name: 'GitHub', icon: 'fab fa-github', color: '#e2e8f0' },
        { name: 'LeetCode', icon: 'fas fa-laptop-code', color: '#ffa116' }
      ]
    }
  ],

  projects: [
    {
      id: 'ai-agent',
      title: 'AI Agent',
      category: 'ai',
      categoryLabel: 'AI Assistant',
      image: 'assets/images/ai-agent.jpg',
      alt: 'AI Agent neural network 3D visualization',
      shortDesc:
        'An AI-powered assistant capable of handling intelligent conversations and assisting users with multiple tasks.',
      highlights: [
        'Handles intelligent multi-turn conversations and assists users across multiple tasks.',
        'Focused on improving user experience through AI-driven automation and interactive responses.'
      ],
      tags: ['Artificial Intelligence', 'Conversational AI', 'Automation'],
      github: '',
      demo: 'https://rythos-ai.vercel.app/'
    },
    {
      id: 'project-hub',
      title: 'Project Hub',
      category: 'web',
      categoryLabel: 'Web Platform',
      image: 'assets/images/project-hub.jpg',
      alt: 'Project Hub glassmorphic dashboard UI visualization',
      shortDesc:
        'A project-focused web platform designed to organize, present, and manage project information in a structured and user-friendly interface.',
      highlights: [
        'Organizes, presents, and manages project information in a structured interface.',
        'Built with responsive web architecture, modular JavaScript, and PWA support.'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript'],
      github: 'https://github.com/namanpandey9693/project-hub',
      demo: 'https://project-hub-9693.vercel.app/'
    },
    {
      id: 'prompt-war',
      title: 'Prompt War',
      category: 'ai',
      categoryLabel: 'Generative AI',
      image: 'assets/images/prompt-war.jpg',
      alt: 'Prompt War generative AI energy core visualization',
      shortDesc:
        'A prompt-engineering project focused on solving AI-based challenges through effective prompt design and generative AI techniques.',
      highlights: [
        'Focused on solving AI-based challenges using structured prompt design and generative AI workflows.',
        'Applied logical problem-solving and modern AI tooling to deliver interactive solutions.'
      ],
      tags: ['Generative AI', 'Prompt Engineering', 'Problem Solving'],
      github: 'https://github.com/namanpandey9693/promptWar',
      demo: 'https://prompt-war-two.vercel.app/'
    }
  ],

  certifications: [
    {
      id: 'cert-databricks-ml',
      title: 'Machine Learning',
      issuer: 'Databricks',
      badge: 'Databricks',
      category: 'ai',
      icon: 'fas fa-gears',
      description:
        'Applied machine learning workflows, supervised and unsupervised modeling fundamentals on the Databricks platform.'
    },
    {
      id: 'cert-databricks-ml-python',
      title: 'Machine Learning Using Python',
      issuer: 'Databricks',
      badge: 'Databricks',
      category: 'ai',
      icon: 'fab fa-python',
      description:
        'Implementing machine learning pipelines, feature engineering, and model evaluation using Python on Databricks.'
    },
    {
      id: 'cert-genai-studio',
      title: 'Introduction to Generative AI Studio',
      issuer: 'Generative AI Studio',
      badge: 'Generative AI',
      category: 'ai',
      icon: 'fas fa-wand-magic-sparkles',
      description:
        'Foundations of designing, prompting, and tuning generative AI workflows using Generative AI Studio.'
    },
    {
      id: 'cert-elements-ai',
      title: 'Certified Elements of AI',
      issuer: 'University of Helsinki',
      badge: 'International Certification',
      category: 'ai',
      icon: 'fas fa-award',
      description:
        'International certification covering core principles, reasoning, and real-world applications of Artificial Intelligence.'
    },
    {
      id: 'cert-ml',
      title: 'Machine Learning Certificate',
      issuer: 'Machine Learning',
      badge: 'Certificate',
      category: 'ai',
      icon: 'fas fa-robot',
      description:
        'Focused on foundational Machine Learning algorithms, model evaluation, and applied problem-solving techniques.'
    },
    {
      id: 'cert-cloud',
      title: 'Cloud Computing Certificate',
      issuer: 'Cloud Computing',
      badge: 'Certificate',
      category: 'cloud',
      icon: 'fas fa-cloud',
      description:
        'Covers core cloud infrastructure concepts, deployment fundamentals, and scalable cloud services.'
    },
    {
      id: 'cert-building-ai',
      title: 'Building AI Certificate',
      issuer: 'University of Helsinki',
      badge: 'Certificate',
      category: 'ai',
      icon: 'fas fa-brain',
      description:
        'Hands-on exploration of AI methods, optimization, and building practical AI-driven solutions.'
    },
    {
      id: 'cert-additional',
      title: 'Additional AI & Technology Certifications',
      issuer: 'AI & Technology',
      badge: 'Certifications',
      category: 'tech',
      icon: 'fas fa-microchip',
      description:
        'Additional completed certifications strengthening technical foundations across AI and modern software tools.'
    }
  ],

  achievements: [
    {
      title: 'Adobe Event / Program',
      badge: 'Participation Certificate',
      icon: 'fas fa-certificate',
      description: 'Participated in an Adobe event/program and received a Participation Certificate.'
    },
    {
      title: 'Smart India Hackathon (SIH)',
      badge: 'Participation Certificate',
      icon: 'fas fa-trophy',
      description: 'Participated in the Smart India Hackathon (SIH) and received a Participation Certificate.'
    },
    {
      title: 'Prompt War',
      badge: 'Participation Certificate',
      icon: 'fas fa-wand-magic-sparkles',
      description: 'Participated in Prompt War and received a Participation Certificate.'
    },
    {
      title: 'IIM Indore Hackathon',
      badge: 'Participation Certificate',
      icon: 'fas fa-medal',
      description: 'Participated in the IIM Indore Hackathon and received a Participation Certificate.'
    }
  ],

  education: [
    {
      period: 'Expected Graduation: 2029',
      degree: 'Bachelor of Technology (B.Tech) – Artificial Intelligence & Machine Learning',
      institution: 'Parul University, Vadodara, Gujarat',
      status: 'Pursuing',
      icon: 'fas fa-university',
      description:
        'Specializing in Artificial Intelligence & Machine Learning with a strong foundation in programming (C++, Python, JavaScript), Data Structures & Algorithms, and modern web development.'
    },
    {
      period: '2023 – 2025',
      degree: 'Higher Secondary Education (12th)',
      institution: 'Science Stream — PCM with Computer Science',
      status: 'Completed',
      icon: 'fas fa-school',
      description:
        'Completed higher secondary education with a strong focus on Mathematics, Physics, and Computer Science, building a solid foundation for engineering studies.'
    }
  ]
};
