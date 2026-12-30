export const profile = {
  name: "Anibal Rivera",
  email: "anriverax@gmail.com",
  phone: "+503 6076 8296",
  whatsapp: "50360768296",
  github: "https://github.com/anriverax",
  linkedin: "https://www.linkedin.com/in/anibal-antonio-rivera-480597164"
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
  backend: ["Node.js", "Express.js", "NestJS", "C# / .NET", "PHP / Laravel"],
  data: ["PostgreSQL", "Redis", "MongoDB", "SQL Server"],
  cloud: ["AWS", "Azure", "Docker", "Git"]
};

/** Logos en public/img/skills. */
export const tools = [
  { name: "React", logo: "react.png" },
  { name: "Next.js", logo: "next.png" },
  { name: "TypeScript", logo: "ts.png" },
  { name: "Tailwind CSS", logo: "tailwind.png" },
  { name: "Node.js", logo: "node.png" },
  { name: "NestJS", logo: "nestjs.png" },
  { name: "C# / .NET", logo: "c.png" },
  { name: "Laravel", logo: "laravel.png" },
  { name: "PostgreSQL", logo: "postgresql.png" },
  { name: "MongoDB", logo: "mongodb.png" },
  { name: "SQL Server", logo: "sql.png" },
  { name: "Redis", logo: "redis.png" },
  { name: "AWS", logo: "aws.png" },
  { name: "Azure", logo: "azure.png" },
  { name: "Docker", logo: "docker.svg" }
];
