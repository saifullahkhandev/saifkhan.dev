import type { NextConfig } from "next";
import createMDX from '@next/mdx'


const nextConfig: NextConfig = {
  /* config options here */
    // pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
    images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pro.aceternity.com", // Aceternity site itself
      },
      {
        protocol: "https",
        hostname: "cdn.shopify.com", // Their actual CDN for images
      },
    ],
  },

  async redirects() {
    // The case studies moved from /projects/<slug> to /case-studies/<slug>.
    const caseStudies = ["milotrack", "refio", "kastro"].map((slug) => ({
      source: `/projects/${slug}`,
      destination: `/case-studies/${slug}`,
      permanent: true,
    }));
    // The blog became a list of videos; single posts no longer have their own page.
    const blog = [
      { source: "/blog", destination: "/videos", permanent: true },
      { source: "/blog/:slug", destination: "/videos", permanent: true },
    ];
    return [...caseStudies, ...blog];
  },
};

// const withMDX = createMDX({
//   // Add markdown plugins here, as desired
//     extension: /\.(md|mdx)$/,

// })
 

// export default withMDX(nextConfig)
export default nextConfig
