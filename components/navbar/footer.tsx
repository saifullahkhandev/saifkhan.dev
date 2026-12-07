import React from "react";
import Container from "../container";
import { socialLinks } from "@/constants/site";

export const Footer = () => {
  return (
    <Container className="flex flex-col items-center gap-6 md:flex-row justify-between py-3 px-10 border-t border-neutral-100">
      <p className="text-xs text-neutral-500">Built with love by Saifullah Khan.</p>
      <div className="flex items-center justify-center gap-4">
        {socialLinks.map(({ name, href, Icon, external }) => (
          <a
            key={name}
            href={href}
            aria-label={name}
            title={name}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            <Icon className="size-4 text-neutral-500 hover:text-neutral-700" />
          </a>
        ))}
      </div>
    </Container>
  );
};
