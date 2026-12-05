import type { Metadata } from "next";
// import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import { ViewTransitions } from "next-view-transitions";
import { Footer } from "@/components/navbar/footer";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/theme-provider";

// const inter = Inter({
//   subsets: ["latin"],
//   preload: true,
//   weight: ["400", "500", "600", "700", "800", "900"],
// });
export const metadata: Metadata = {
 title: "Saifullah Khan | Full-Stack & Mobile App Developer Portfolio",
description: "Freelance Full-Stack & Mobile App Developer specializing in React, Node.js, and Flutter. I build modern, scalable, and user-friendly web & mobile applications for businesses worldwide.",

  icons: {
    icon: "/icons/favicon.ico",
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html lang="en" suppressHydrationWarning>
        <body
          // className={`${inter.className} antialiased bg-neutral-100 dark:bg-neutral-700 [--pattern-fg:var(--color-neutral-950)]/5 `}
          className={` antialiased bg-neutral-100 dark:bg-neutral-700 [--pattern-fg:var(--color-neutral-950)]/5 `}
        >
          <ThemeProvider>
            <Toaster position="top-center"  />
            <Navbar />
            {children}
            <Footer/>
          </ThemeProvider>
        </body>
      </html>
    </ViewTransitions>
  );
}
