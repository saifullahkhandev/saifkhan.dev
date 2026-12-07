import Container from "@/components/container";
import { Metadata } from "next";
import { compileMDX, MDXRemote } from 'next-mdx-remote/rsc'
import fs from 'fs/promises';
import path from "path";
import { redirect } from "next/navigation";
import { getSingleBlog } from "@/utils/mdx";
import Scales from "@/components/scales";
import { pageMetadata } from "@/lib/metadata";


export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const blog = await getSingleBlog(slug);
    if (!blog) return {};
    return pageMetadata({
        title: blog.frontmatter.title,
        description: blog.frontmatter.description,
        path: `/blog/${slug}`,
    });
}

export default async function SingleBlogPage({
    params,
}: {
    params: Promise<{ slug: string }>; // <-- note Promise here
}) {
    const { slug } = await params; // <-- await params before using

    const blog = await getSingleBlog(slug);
    if (!blog) {
        redirect("/blog");
    }

    const { content, frontmatter } = blog;

    return (
        <div className="flex min-h-screen items-start justify-start">
            <Container className="min-h-screen px-10 md:pt-20 md:pb-10">
                <Scales />
                <img
                    src={frontmatter.image}
                    alt={frontmatter.title}
                    className="w-full max-h-96 object-cover shadow-xl rounded-2xl mb-20 max-w-2xl mx-auto"
                />
                <div className="prose mx-auto">
                    {content}
                </div>
            </Container>
        </div>
    );
}
