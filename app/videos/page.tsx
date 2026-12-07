import type { Metadata } from "next";
import Container from "@/components/container";
import Heading from "@/components/heading";
import SubHeading from "@/components/subheading";
import Scales from "@/components/scales";
import { getVideos } from "@/utils/mdx";
import { pageMetadata } from "@/lib/metadata";
import { formatDate, truncateAtWord } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Tech videos",
  description: "Short videos on how real systems work and what I learn building them.",
  path: "/videos",
});

export default async function VideosPage() {
  const videos = await getVideos();

  return (
    <div className="flex min-h-screen items-start justify-start">
      <Container className="min-h-screen pt-10 px-10 md:pt-20 md:pb-10 relative md:px-12">
        <Scales />
        <Heading>Tech videos</Heading>
        <SubHeading as="p">
          Short videos on how real systems work and what I learn building them.
        </SubHeading>

        <div className="flex flex-col gap-8 py-10 px-4">
          {videos.map((video) => (
            <a
              href={video.link}
              target="_blank"
              rel="noopener noreferrer"
              key={video.slug}
              className="pb-10 block hover:opacity-80 transition"
            >
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-primary text-base font-bold tracking-tight">{video.title}</h2>
                <p className="text-secondary shrink-0 text-sm">{formatDate(video.date)}</p>
              </div>
              <p className="text-secondary max-w-lg pt-4 text-sm">
                {truncateAtWord(video.description, 150)}
              </p>
              <p className="text-secondary pt-2 text-xs font-medium underline underline-offset-4">
                Watch on YouTube
              </p>
            </a>
          ))}
        </div>
      </Container>
    </div>
  );
}
