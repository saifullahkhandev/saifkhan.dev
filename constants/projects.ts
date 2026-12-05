export type Project = {
  title: string;
  /** Optional: cards without a screenshot render a neutral title tile instead. */
  image?: string;
  href: string;
  description: string;
  stack?: string[];
  /** Marks an illustrative concept piece (fictional figures), shown with a badge on the card. */
  sample?: boolean;
};

export const projects: Project[] = [
  {
    title: "MiloTrack",
    description:
      `A multi-tenant SaaS that turns a driver's trip into clean, audit-ready Medicaid billing.
Built and run end to end as the sole developer.`,
    href: "/projects/milotrack",
    stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Vercel"],
  },

  {
    title: "Draw By Hands",
    description:
      `A real-time collaborative drawing tool. Multiple users can draw together simultaneously
with live cursor tracking, a variety of brushes, and an infinite canvas.
Built with WebSockets for real-time sync and Redis for pub/sub messaging.`,
    image: "/project1.jpg",
    href: "https://drawbyhands.vercel.app/",
    stack: ["Next.js",  "Node.js", "Express", "tRPC", "WebSockets",  "Redis", "Prisma", "Turborepo"],
  },
    {
    title: "Syntax Rush",
    description:
      `A typing speed test built specifically for developers. Practice typing with real code snippets
across multiple programming languages. Track your WPM, accuracy, and improvement over time.`,
    image: "/project0.png",
    href: "https://syntax-rush.vercel.app/",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Redux", "Prisma", "PostgreSQL"],
  },
  // {
  //   title: "Apple Vision Pro",
  //   description:
  //     "A revolutionary spatial computing device that blends digital content with the physical world.",
  //   image: "/project3.jpg",
  //   href: "https://saif72437.github.io/apple-vision-pro-clone/",
  //   stack: ["HTML", "CSS", "JavaScript", "Git", "GitHub"],
  // },
  {
    title: "Writeup — Blogging Platform",
    description:
      `A full-featured blogging platform with rich text editing, image uploads via Cloudinary,
user authentication, and a clean reading experience. Built with a focus on performance
and content creator  `,
    image: "/project2.jpg",
    href: "https://medium-clone-tau.vercel.app/",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "Jest", "Cloudinary"],
  },
  {
    title: "Refio",
    description:
      `Sample case study: a staffing agency moves reference checks from phone calls
to structured, async surveys and scored candidate comparisons.`,
    href: "/projects/refio",
    sample: true,
  },
  {
    title: "Kastro",
    description:
      `Sample case study: an AI content engine that runs on-brand,
multi-channel social for a SaaS with about an hour of human time a week.`,
    href: "/projects/kastro",
    sample: true,
  },

  // {
  //   title: "Airbnb Clone",
  //   description:
  //     "A web application that allows users to book unique accommodations around the world.",
  //   image: "/project4.jpg",
  //   href: "https://airbnb-clone-lake-rho.vercel.app/",
  //   stack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma",],
  // },
];
