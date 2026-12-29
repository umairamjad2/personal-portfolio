// Projects section. Projects appear in the order listed here.
// image: file name inside public/Projects
// featured: true shows the "Latest" badge

export const projects = {
  heading: { text: "Featured", highlight: "Projects" },
  intro:
    "Here are some of my recent projects. Each project was carefully crafted with attention to detail, performance, and user experience.",
  badge: "Latest",
  demoLabel: "Live Demo",
  codeLabel: "Code",
  githubButton: "Check My Github",
  items: [
    {
      title: "TaskNest: Full-Stack Task Manager",
      description:
        "A full-stack task manager with a drag-and-drop Kanban board, progress dashboard and production-grade auth: email verification, password reset, multi-device sessions with rotating refresh tokens, and role-based access. Try the one-click demo, no sign-up needed.",
      image: "tasknest.png",
      tags: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Prisma"],
      demoUrl: "https://nest-frontend-apis.vercel.app/",
      githubUrl: "https://github.com/umairamjad2/nest-frontend-apis",
      featured: true,
    },
    {
      title: "Real-Time Chat Application",
      description:
        "A full-stack real-time chat application built with the MERN stack and Socket.IO. Features secure JWT authentication, instant messaging, online/offline user status, and profile management. Deployed using Railway (backend) and Vercel (frontend).",
      image: "chat-app.png",
      tags: ["React", "Node.js", "Express", "MongoDB", "Socket.IO"],
      demoUrl: "https://chat-app-frontend-gules.vercel.app/",
      githubUrl: "https://github.com/umairamjad2/ChatApp-Frontend",
    },
    {
      title: "Blog Application",
      description:
        "A modern blog app built with Next.js, MongoDB, and custom APIs. Focused on speed, scalability, and a clean user experience. Every post, every line of code — crafted with passion.",
      image: "DeshifyImg.png",
      tags: ["Next.js", "MongoDB", "API"],
      demoUrl: "https://deshify-blog-app.vercel.app/",
      githubUrl: "https://github.com/umairamjad2/deshify-blog-app",
    },
    {
      title: "Netflix Clone",
      description:
        "A Netflix-style streaming app built with React.js and Firebase. Features user authentication, real movie data from TMDB API, and a responsive, smooth interface designed for seamless viewing.",
      image: "netflix-clone.png",
      tags: ["React", "Firebase", "TMDB API"],
      demoUrl: "https://umairamjad2.github.io/Netflixclone/",
      githubUrl: "https://github.com/umairamjad2/Netflixclone",
    },
    {
      title: "Amazon Clone",
      description:
        "Amazon-like e-commerce app built with React.js. Features product browsing, cart management, and a fully responsive, user-friendly interface designed for smooth shopping across devices.",
      image: "amazon-clone.png",
      tags: ["React", "CSS", "JavaScript"],
      demoUrl: "https://umairamjad2.github.io/amazonclone/",
      githubUrl: "https://github.com/umairamjad2/amazonclone",
    },
    {
      title: "CRUD Admin Dashboard",
      description:
        "A professional full-stack CRUD Admin Dashboard built with React, .NET API, and Tailwind CSS. Designed for efficient data management with a sleek UI and seamless backend integration.",
      image: "Crud-dashboard.webp",
      tags: ["React", ".NET API", "Tailwind CSS"],
      demoUrl: "https://github.com/umairamjad2/CRUD-Person",
      githubUrl: "https://github.com/umairamjad2/CRUD-Person",
    },
    {
      title: "Weather App",
      description:
        "Real-time weather app built with HTML, CSS, and JavaScript. Delivers accurate forecasts via APIs with an interactive, clean, and responsive interface for all devices.",
      image: "weather-app.png",
      tags: ["HTML", "CSS", "JavaScript", "API"],
      demoUrl: "https://umairamjad2.github.io/weather-app/",
      githubUrl: "https://github.com/umairamjad2/weather-app",
    },
  ],
};
