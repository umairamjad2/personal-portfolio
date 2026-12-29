// About section. Wrap words in **double stars** to make them bold.
import { Code, GitBranch, Network, Smartphone } from "lucide-react";

export const about = {
  heading: { text: "About", highlight: "Me" },
  label: "Who I Am",
  // The title under the label comes from profile.js
  paragraphs: [
    "I'm a Full-Stack Developer at **NxtHatch Technologies**, building modern, scalable, and user-friendly digital experiences. I specialize in responsive web applications with **React.js, Next.js, and TypeScript**, with a strong focus on clean code and performance.",
    "On the backend, I use **Node.js, NestJS, and Express.js** to build secure, efficient REST APIs backed by PostgreSQL, Prisma, and MongoDB.",
    "I also develop **WordPress** websites, customize **WooCommerce** stores, work with Webflow and Framer, and build cross-platform mobile apps with **Flutter**.",
    "My workflow includes AI tools like **Claude Code, ChatGPT, Cursor, and Antigravity**, which help me build, debug, and improve code faster.",
    "I enjoy solving real-world problems, exploring new technologies, and turning ideas into reliable digital products.",
  ],
  cards: [
    {
      icon: Code,
      title: "Frontend Development",
      desc: "React, Next.js, TypeScript, Tailwind CSS, Redux — fast, responsive UIs built from Figma designs.",
    },
    {
      icon: Network,
      title: "Backend & APIs",
      desc: "NestJS, Node.js, .NET Web API, PostgreSQL, Prisma, MongoDB — secure, scalable REST APIs.",
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      desc: "Flutter & Dart — cross-platform mobile apps with native-like performance.",
    },
    {
      icon: GitBranch,
      title: "Dev Tools",
      desc: "Git, GitHub, Postman, Figma, VS Code, Claude Code — end-to-end development workflow.",
    },
  ],
};
