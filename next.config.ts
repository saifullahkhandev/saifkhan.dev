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
    return ["milotrack", "refio", "kastro"].map((slug) => ({
      source: `/projects/${slug}`,
      destination: `/case-studies/${slug}`,
      permanent: true,
    }));
  },
};

// const withMDX = createMDX({
//   // Add markdown plugins here, as desired
//     extension: /\.(md|mdx)$/,

// })
 

// export default withMDX(nextConfig)
export default nextConfig
