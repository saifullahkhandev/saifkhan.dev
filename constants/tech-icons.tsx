import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiNodedotjs,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiMongodb,
  SiFirebase,
  SiFramer,
  SiSocketdotio,
  SiGit,
  SiVercel,
  SiPrisma,
  SiSupabase,
  SiPostgresql,
  SiRedis,
  SiDocker,
  SiGraphql,
  SiExpress,
  SiPython,
  SiDjango,
  SiFlask,
  SiAmazonwebservices,
  SiGithub,
  SiLinux,
  SiSanity,
  SiStripe,
  SiCloudinary,
  SiOpenai,
  SiRedux,
  SiVite,
  SiVitest,
  SiJest,
  SiMysql,
  SiSqlite,
  SiNestjs,
  SiTrpc,
  SiDrizzle,
  SiTurborepo,
} from "react-icons/si";
import React from "react";

const cls = "h-4 w-4 shrink-0";

export const techIcons: Record<string, { name: string; icon: React.ReactNode }> = {
  // Frontend
  React:               { name: "React",           icon: <SiReact          className={cls} color="#61DAFB" /> },
  "Next.js":           { name: "Next.js",          icon: <SiNextdotjs      className={cls} color="#000000" /> },
  "Tailwind CSS":      { name: "Tailwind CSS",     icon: <SiTailwindcss    className={cls} color="#06B6D4" /> },
  TypeScript:          { name: "TypeScript",       icon: <SiTypescript     className={cls} color="#3178C6" /> },
  JavaScript:          { name: "JavaScript",       icon: <SiJavascript     className={cls} color="#F7DF1E" /> },
  HTML:                { name: "HTML",             icon: <SiHtml5          className={cls} color="#E34F26" /> },
  CSS:                 { name: "CSS",              icon: <SiCss3           className={cls} color="#1572B6" /> },
  Redux:               { name: "Redux",            icon: <SiRedux          className={cls} color="#764ABC" /> },
  "Framer Motion":     { name: "Framer Motion",    icon: <SiFramer         className={cls} color="#0055FF" /> },
  Vite:                { name: "Vite",             icon: <SiVite           className={cls} color="#646CFF" /> },

  // Backend
  "Node.js":           { name: "Node.js",          icon: <SiNodedotjs      className={cls} color="#339933" /> },
  Express:             { name: "Express",           icon: <SiExpress        className={cls} color="#000000" /> },
  "NestJS":            { name: "NestJS",            icon: <SiNestjs         className={cls} color="#E0234E" /> },
  Python:              { name: "Python",            icon: <SiPython         className={cls} color="#3776AB" /> },
  Django:              { name: "Django",            icon: <SiDjango         className={cls} color="#092E20" /> },
  Flask:               { name: "Flask",             icon: <SiFlask          className={cls} color="#000000" /> },
  GraphQL:             { name: "GraphQL",           icon: <SiGraphql        className={cls} color="#E10098" /> },
  tRPC:                { name: "tRPC",              icon: <SiTrpc           className={cls} color="#2596BE" /> },
  WebSockets: { name: "WebSockets", icon: <SiSocketdotio className={cls} color="#010101" /> },
  "Socket.io":         { name: "Socket.io",         icon: <SiSocketdotio    className={cls} color="#010101" /> },

  // Databases & ORMs
  MongoDB:             { name: "MongoDB",           icon: <SiMongodb        className={cls} color="#47A248" /> },
  PostgreSQL:          { name: "PostgreSQL",        icon: <SiPostgresql     className={cls} color="#4169E1" /> },
  MySQL:               { name: "MySQL",             icon: <SiMysql          className={cls} color="#4479A1" /> },
  SQLite:              { name: "SQLite",            icon: <SiSqlite         className={cls} color="#003B57" /> },
  Redis:               { name: "Redis",             icon: <SiRedis          className={cls} color="#DC382D" /> },
  Prisma:              { name: "Prisma",            icon: <SiPrisma         className={cls} color="#2D3748" /> },
  Drizzle:             { name: "Drizzle",           icon: <SiDrizzle        className={cls} color="#C5F74F" /> },
  Supabase:            { name: "Supabase",          icon: <SiSupabase       className={cls} color="#3ECF8E" /> },
  Firebase:            { name: "Firebase",          icon: <SiFirebase       className={cls} color="#FFCA28" /> },

  // DevOps & Tools
  Git:                 { name: "Git",               icon: <SiGit            className={cls} color="#F05032" /> },
  GitHub:              { name: "GitHub",            icon: <SiGithub         className={cls} color="#181717" /> },
  Vercel:              { name: "Vercel",            icon: <SiVercel         className={cls} color="#000000" /> },
  Docker:              { name: "Docker",            icon: <SiDocker         className={cls} color="#2496ED" /> },
  AWS:                 { name: "AWS",               icon: <SiAmazonwebservices className={cls} color="#FF9900" /> },
  Linux:               { name: "Linux",             icon: <SiLinux          className={cls} color="#FCC624" /> },

  // Services & APIs
  Stripe:              { name: "Stripe",            icon: <SiStripe         className={cls} color="#635BFF" /> },
  Cloudinary:          { name: "Cloudinary",        icon: <SiCloudinary     className={cls} color="#3448C5" /> },
  Sanity:              { name: "Sanity",            icon: <SiSanity         className={cls} color="#F03E2F" /> },
  OpenAI:              { name: "OpenAI",            icon: <SiOpenai         className={cls} color="#412991" /> },

  // Testing
  Jest:                { name: "Jest",              icon: <SiJest           className={cls} color="#C21325" /> },
  Vitest:              { name: "Vitest",            icon: <SiVitest         className={cls} color="#6E9F18" /> },

  // Monorepos & Build Tools
  Turborepo: { name: "Turborepo", icon: <SiTurborepo className={cls} color="#EF4444" /> },
};