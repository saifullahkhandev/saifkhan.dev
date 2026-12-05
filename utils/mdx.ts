import { promises as fs } from "fs";
import { compileMDX } from "next-mdx-remote/rsc";
import path from "path";

type FrontMatterType = {
    title: string;
    description: string;
    image: string;
    date: string;
    link: string;
};

export const getSingleBlog = async (slug: string) => {
    try {
        const singleBlog = await fs.readFile(
            path.join(process.cwd(), "data", `${slug}.mdx`),
            "utf-8"
        );
        if (!singleBlog) return null;

        const { content, frontmatter } = await compileMDX<FrontMatterType>({
            source: singleBlog,
            options: { parseFrontmatter: true },
        });

        return { content, frontmatter };
    } catch (error) {
        return null;
    }
};



export const getBlogs = async () => {
    const files = await fs.readdir(path.join(process.cwd(), 'data'));
    const allBlogs = await Promise.all(files.map(async file => {
        const slug = file.replace('.mdx', '');
        const frontmatter = await getBlogFrontMatterBySlug(slug);
        return {
            slug,
            ...frontmatter
        }
    }));
    return allBlogs.sort((a, b) => new Date(b?.date ?? 0).getTime() - new Date(a?.date ?? 0).getTime());
}



const getBlogFrontMatterBySlug = async (slug: string) => {

    const singleBlog = await fs.readFile(
        path.join(process.cwd(), "data", `${slug}.mdx`),
        "utf-8",
    );

    if (!singleBlog) {
        return null;
    }
    const { frontmatter } = await compileMDX<FrontMatterType>({
        source: singleBlog,
        options: { parseFrontmatter: true },
    });
    return frontmatter;
}

