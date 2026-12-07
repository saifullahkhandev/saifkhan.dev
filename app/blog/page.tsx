import Container from "@/components/container";
import { getBlogs } from "@/utils/mdx";
import { Metadata } from "next";
import Heading from "@/components/heading";
import SubHeading from "@/components/subheading";
import Scales from "@/components/scales";
import { pageMetadata } from "@/lib/metadata";
import { formatDate, truncateAtWord } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Writing and videos",
  description:
    "Short posts and videos by Saifullah Khan on web development, backend performance and how real systems work.",
  path: "/blog",
});

export default async function BlogPage() {
  const allBlogs = await getBlogs();

  return (
    <div className="flex min-h-screen items-start justify-start">
      <Container className="min-h-screen pt-10 px-10 md:pt-20 md:pb-10 relative md:px-12">
        <Scales/>

           
        <Heading>Writing and videos</Heading>
        <SubHeading >
          I write about web development, mobile apps, freelancing, and modern technologies to inspire and guide both clients and fellow developers.
        </SubHeading>

        <div className="flex flex-col gap-8 py-10 px-4">
          {allBlogs.map((blog, idx) => (
            <a
              href={blog.link}
              target="_blank"
              rel="noopener noreferrer"
              key={idx}
              className="pb-10 block hover:opacity-80 transition"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-primary text-base font-bold tracking-tight">
                  {blog.title}
                </h2>
                <p className="text-secondary text-sm md:text-sm">
                  {formatDate(blog.date)}
                </p>
              </div>
              <p className="text-secondary max-w-lg pt-4 text-sm md:text-sm">
                {truncateAtWord(blog.description ?? "", 150)}
              </p>
            </a>
          ))}
        </div>
      </Container>
    </div>
  );
}
