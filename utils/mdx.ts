import { promises as fs } from "fs";
import { compileMDX } from "next-mdx-remote/rsc";
import path from "path";

/** Frontmatter of a video entry in data/*.mdx. */
type VideoFrontMatter = {
    title: string;
    description: string;
    date: string;
    link: string;
};

const DATA_DIR = path.join(process.cwd(), "data");

/** All videos in data/, newest first. */
export const getVideos = async () => {
    const files = (await fs.readdir(DATA_DIR)).filter((file) => file.endsWith(".mdx"));
    const videos = await Promise.all(
        files.map(async (file) => {
            const source = await fs.readFile(path.join(DATA_DIR, file), "utf-8");
            const { frontmatter } = await compileMDX<VideoFrontMatter>({
                source,
                options: { parseFrontmatter: true },
            });
            return { slug: file.replace(/\.mdx$/, ""), ...frontmatter };
        })
    );
    return videos.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};
