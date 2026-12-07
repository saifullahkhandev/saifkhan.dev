import React from 'react'
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';

import Container from "@/components/container";
import Projects from '@/components/projects';
import Heading from '@/components/heading';
import SubHeading from '@/components/subheading';
import { projects } from '@/constants/projects';
import Scales from '@/components/scales';


export const metadata: Metadata = pageMetadata({
  title: "Side projects",
  description:
    "Side projects by Saifullah Khan: things built to learn, test ideas, or solve a problem, including Draw By Hands, Syntax Rush and Writeup.",
  path: "/projects",
});

function ProjectPage() {
  return (
   <div className="min-h-screen flex items-start justify-start">
        <Container className="relative  mx-auto h-full w-full max-w-4xl bg-white pt-10 dark:bg-neutral-900 min-h-screen px-4 md:px-8 md:pt-20 md:pb-10">
          <Scales/>
        <Heading >Projects</Heading>
        <SubHeading as="p">
          Things I built to learn, test ideas, or solve a problem I had.
        </SubHeading>

        <Projects projects={projects} />


      </Container>
      </div>
  )
}

export default ProjectPage
