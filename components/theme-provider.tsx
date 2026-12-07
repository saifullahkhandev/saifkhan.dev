"use client";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { MotionConfig } from "motion/react";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    // changing theme to light or dark will add a class to the root element, which we can use in our CSS to apply different styles based on the theme. For example, if the user selects the dark theme, a "dark" class will be added to the root element, allowing us to write CSS rules that target elements with the "dark" class to apply dark mode styles.
    <NextThemesProvider attribute="class" defaultTheme="light" enableSystem>
      {/* Skips movement in every motion animation when the OS asks for reduced motion. */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </NextThemesProvider>
  );
}
