export type Project = {
  title: string;
  /** Optional: cards without a screenshot render a neutral title tile instead. */
  image?: string;
  href: string;
  description: string;
  stack?: string[];
};

export const projects: Project[] = [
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
  {
    title: "Writeup",
    description:
      "A Medium-style blogging platform with rich text editing, image uploads and user accounts. A practice build.",
    image: "/project2.jpg",
    href: "https://medium-clone-tau.vercel.app/",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "Jest", "Cloudinary"],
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
