export const profile = {
  name: "Anibal Rivera",
  email: "anriverax@gmail.com",
  phone: "+503 6076 8296",
  whatsapp: "50360768296",
  github: "https://github.com/anriverax",
  linkedin: "https://www.linkedin.com/in/anibal-antonio-rivera-480597164",
  messenger: "https://m.me/anibal.rivera.3511"
};

export const whatsappUrl = (text: string) =>
  `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text)}`;

export const technologies = {
  frontend: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Sass",
    "Angular",
    "Material UI",
    "Bootstrap"
  ],
  backend: ["Node.js", "NestJS", "C# / .NET", "PHP / Laravel"],
  data: ["PostgreSQL", "Redis", "MongoDB", "SQL Server"],
  cloud: ["AWS", "Azure", "Docker", "Git"]
};

/** Logos en public/img/skills. */
export const tools = [
  { name: "React", logo: "react" },
  { name: "Next.js", logo: "next" },
  { name: "TypeScript", logo: "ts" },
  { name: "Tailwind CSS", logo: "tailwind" },
  { name: "Node.js", logo: "node" },
  { name: "NestJS", logo: "nestjs" },
  { name: "C# / .NET", logo: "c" },
  { name: "Laravel", logo: "laravel" },
  { name: "PostgreSQL", logo: "postgresql" },
  { name: "MongoDB", logo: "mongodb" },
  { name: "Redis", logo: "redis" },
  { name: "Azure", logo: "azure" }
];
