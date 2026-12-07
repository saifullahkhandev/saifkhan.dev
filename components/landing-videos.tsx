import React from "react";
import { getVideos } from "@/utils/mdx";
import SectionHeading from "./section-heading";
import MotionDiv from "./motion-div";
import { formatDate, truncateAtWord } from "@/lib/utils";

async function LandingVideos() {
  const videos = await getVideos();
  return (
    <div className="mt-10 px-4 py-6">
      <SectionHeading className="mb-4">Tech videos</SectionHeading>
      <div className="flex flex-col gap-8">
        {videos.map((video, idx) => (
          <MotionDiv
            key={video.slug}
            initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.3, delay: idx * 0.1, ease: "easeInOut" }}
          >
            <a
              href={video.link}
              target="_blank"
              rel="noopener noreferrer"
              className="pb-10 block hover:opacity-80 transition"
            >
              <div className="flex flex-col justify-between md:flex-row md:items-center">
                <h3 className="text-primary text-base font-bold tracking-tight">{video.title}</h3>
                <p className="text-secondary text-sm">{formatDate(video.date)}</p>
              </div>
              <p className="text-secondary max-w-lg pt-2 text-sm">
                {truncateAtWord(video.description, 120)}
              </p>
              <p className="text-secondary pt-2 text-xs font-medium underline underline-offset-4">
                Watch on YouTube
              </p>
            </a>
          </MotionDiv>
        ))}
      </div>
    </div>
  );
}

export default LandingVideos;
