import { Experience, Project, Skill } from './types';

export const SITE_CONFIG = {
  name: "Ker",
  title: "Full Stack Engineer",
  email: "contact@kerserver.org",
  github: "https://github.com/ker1010",
  linkedin: "https://linkedin.com/in/ker-lee-meng-30734431b", // Empty for now
};

export const ABOUT_TEXT = `
I am a passionate Full Stack Developer with a keen eye for UI/UX design.
My journey began with a curiosity for how things work on the web, which led me to master the art of building responsive, accessible, and performant applications.
I specialize in .NET Core, Node.js, and Ionic Framework. 
When I'm not coding, I'm exploring new personal projects or contributing to open-source projects.
`;

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: 1,
    role: "Intern Full Stack Developer",
    company: "Eduvo Academy XCode",
    period: "2024 - 2025",
    description: "Worked on developing and maintaining web applications using .NET Core and Node.js. With AI skills, contributed to building intelligent features that enhance user experience and streamline operations."
  },
  {
    id: 2,
    role: "Self-taught Web Developer",
    company: "Personal",
    period: "2022 - 2024",
    description: "Started learning web development through online courses and tutorials. Built small projects or challenges to practice HTML, CSS, and JavaScript skills."
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 1,
    title: "MyWeatherWX",
    description:
      "High-precision real-time weather radar, lightning tracking, and MET Malaysia warning system with interactive geospatial visualization.",
    tech: ["TypeScript", "Vite", "MapLibre GL", "Cloudflare Workers"],
    link: "https://mywx.kerserver.org",
    image: "/images/projects/myweatherwx.png"
  },
  {
    id: 2,
    title: "HeartBridge",
    description:
      "Native macOS & watchOS companion app streaming live Apple Watch heart rate data via Bonjour local networking into a floating Liquid Glass desktop widget.",
    tech: ["Swift", "SwiftUI", "HealthKit", "Bonjour"],
    image: "/images/projects/heartbridge.png"
  },
  {
    id: 3,
    title: "VatATC",
    description:
      "Real-time air traffic control voice streaming and local AI speech-to-text transcription pipeline powered by WebSockets and Whisper.",
    tech: ["TypeScript", "AI Training", "WebSocket", "Whisper AI"],
    image: "/images/projects/vatatc.png"
  }
];

export const SKILLS_DATA: Skill[] = [
  { name: ".NET Core / C#", level: 90 },
  { name: "Node.js", level: 85 },
  { name: "TypeScript", level: 90 },
  { name: "Ionic / Angular", level: 80 },
  { name: "React / Next.js", level: 85 },
  { name: "Python", level: 80 },
  { name: "SQL / MySQL", level: 80 },
  { name: "Strapi / CMS", level: 75 },
  { name: "AI / LLM Integration", level: 85 },
  { name: "UI/UX Design", level: 80 },
];