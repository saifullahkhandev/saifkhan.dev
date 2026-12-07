"use client";
import { useState, useEffect } from "react";
import Container from "../container";
import { PixelatedCanvas } from "@/components/ui/pixelated-canvas";
import { Link } from "next-view-transitions";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import { IconMenu2, IconX, IconSun, IconMoon } from "@tabler/icons-react";
import { useTheme } from "next-themes";

function Navbar() {
  const navItems = [
    { title: "About", href: "/about" },
    { title: "Case Studies", href: "/case-studies" },
    { title: "Projects", href: "/projects" },
    { title: "Contact", href: "/contact" },
    { title: "Videos", href: "/videos" },
  ];

  const [hovered, setHovered] = useState<number | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const { scrollY } = useScroll();

  // All scroll-driven values as MotionValues so they interpolate smoothly
  const y = useTransform(scrollY, [0, 100], [0, 10]);
  const width = useTransform(scrollY, [0, 100], ["92%", "50%"]);
  const borderRadius = useTransform(scrollY, [0, 100], ["0px", "9999px"]);
  const paddingInline = useTransform(scrollY, [0, 100], ["40px", "12px"]);
  const boxShadow = useTransform(
    scrollY,
    [0, 80],
    ["0px 0px 0px 0px rgba(0,0,0,0)", "var(--shadow-aceternity)"]
  );

  const menuVariants: Variants = {
    hidden: { opacity: 0, y: -16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.25, ease: "easeOut", staggerChildren: 0.07 },
    },
    exit: { opacity: 0, y: -16, transition: { duration: 0.2, ease: "easeIn" } },
  };

  const linkVariants: Variants = {
    hidden: { opacity: 0, y: -8 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.2 } },
  };

  return (
    <Container className="relative mx-auto h-full w-full max-w-4xl bg-white pt-10 md:pt-0 dark:bg-neutral-900">
      {/* Desktop Navbar */}
      <motion.nav
        style={{
          boxShadow,
          width,
          y,
          paddingInline,
          borderRadius,
        }}
        className="hidden md:flex z-[999] top-0 fixed h-fit min-w-fit inset-x-0 mx-auto items-center justify-between gap-4 py-2 bg-white/50 dark:bg-neutral-900/50 max-w-4xl backdrop-blur-sm"
      >
        <Link href="/" aria-label="Home" className="shrink-0">
          <PixelatedCanvas
            src="/_next/image?url=%2Favatar.png&w=128&q=75"
            width={40}
            height={40}
            priority
            cellSize={1}
            dotScale={1.0}
            shape="square"
            backgroundColor=""
            dropoutStrength={0}
            distortionMode="repel"
            distortionStrength={5}
            distortionRadius={30}
            jitterStrength={1.5}
            tintStrength={0}
            className="rounded-full"
          />
        </Link>

        <div className="flex items-center">
          {/* <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="flex items-center rounded-md px-2 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            aria-label="Toggle theme"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mounted && (
                <motion.span
                  key={theme === "dark" ? "sun" : "moon"}
                  initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                  className="inline-block"
                >
                  {theme === "dark"
                    ? <IconSun className="h-4 w-4 text-neutral-700 dark:text-secondary" />
                    : <IconMoon className="h-4 w-4 text-neutral-700 dark:text-secondary" />}
                </motion.span>
              )}
            </AnimatePresence>
          </button> */}
          {navItems.map((item, idx) => (
            <Link
              className="text-sm relative whitespace-nowrap px-2 py-1"
              key={idx}
              href={item.href}
              onMouseEnter={() => setHovered(idx)}
              onMouseLeave={() => setHovered(null)}
            >
              {hovered === idx && (
                <motion.span
                  layoutId="hovered-span"
                  className="h-full w-full absolute inset-0 rounded-md bg-neutral-100 dark:bg-neutral-800"
                />
              )}
              <span className="relative z-10">{item.title}</span>
            </Link>
          ))}
        </div>
      </motion.nav>

      {/* Mobile Navbar */}
      <nav className="flex md:hidden z-[999] top-0 fixed h-fit inset-x-0 mx-auto items-center justify-between py-3 px-4 bg-white dark:bg-neutral-900 border-b border-neutral-100 dark:border-neutral-800">
        <Link href="/" aria-label="Home" className="shrink-0">
          <PixelatedCanvas
            src="/_next/image?url=%2Favatar.png&w=128&q=75"
            width={32}
            height={32}
            priority
            cellSize={1}
            dotScale={1.0}
            shape="square"
            backgroundColor=""
            dropoutStrength={0}
            distortionMode="repel"
            distortionStrength={5}
            distortionRadius={24}
            jitterStrength={1.5}
            tintStrength={0}
            className="rounded-full"
          />
        </Link>

        <div className="flex items-center gap-1">
          {/* <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="flex h-10 w-10 items-center justify-center rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            aria-label="Toggle theme"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mounted && (
                <motion.span
                  key={theme === "dark" ? "sun-mobile" : "moon-mobile"}
                  initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                  className="inline-block"
                >
                  {theme === "dark"
                    ? <IconSun className="h-4 w-4 text-neutral-700 dark:text-neutral-200" />
                    : <IconMoon className="h-4 w-4 text-neutral-700 dark:text-neutral-200" />}
                </motion.span>
              )}
            </AnimatePresence>
          </button> */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="flex h-10 w-10 items-center justify-center rounded-md text-neutral-700 dark:text-neutral-200"
          >
          <AnimatePresence mode="wait" initial={false}>
            {isOpen ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <IconX size={24} />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <IconMenu2 size={24} />
              </motion.span>
            )}
          </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-14 left-0 right-0 h-screen bg-white dark:bg-neutral-900 p-8 md:hidden z-[998]"
          >
            <motion.ul className="flex flex-col items-center space-y-6" variants={menuVariants}>
              {navItems.map((item, idx) => (
                <motion.li key={idx} variants={linkVariants}>
                  <Link
                    href={item.href}
                    className="text-2xl font-medium text-neutral-800 transition-colors hover:text-neutral-500 dark:text-neutral-200 dark:hover:text-neutral-400"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.title}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </Container>
  );
}

export default Navbar;
