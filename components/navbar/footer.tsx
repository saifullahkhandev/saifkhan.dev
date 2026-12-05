import { IconBrandGithub, IconBrandHackerrank, IconBrandLeetcode, IconBrandLinkedin, IconBrandX } from "@tabler/icons-react";

import Link from "next/link";
import React from "react";
import Container from "../container";



export const Footer = () => {
  return (
    <Container className="flex flex-col items-center gap-6  md:flex-row justify-between py-3 px-10 border-t border-neutral-100">
      <p className="text-xs text-neutral-500">Built with love by Saifullah Khan.</p>
      <div className="flex items-center justify-center gap-4 ">
      <Link href="https://x.com/Saif72437">
        <IconBrandX className="size-4 text-neutral-500 hover:text-neutral-700" />
      </Link>
      <Link href="https://www.linkedin.com/in/saifullah-khan-4aa554231/">
        <IconBrandLinkedin className="size-4 text-neutral-500 hover:text-neutral-700" />
      </Link>
      <Link href="https://github.com/saif72437">
        <IconBrandGithub className="size-4 text-neutral-500 hover:text-neutral-700" />
      </Link>
      <Link href="https://leetcode.com/u/saifullahkhan72437/">
        <IconBrandLeetcode className="size-4 text-neutral-500 hover:text-neutral-700" />
      </Link>
      <Link href="https://www.hackerrank.com/profile/saifullahkhan721">
        <IconBrandHackerrank className="size-4 text-neutral-500 hover:text-neutral-700" />
      </Link>
      
    </div>
  </Container>
);
};
