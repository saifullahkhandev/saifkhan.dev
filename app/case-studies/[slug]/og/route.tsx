import { ImageResponse } from "next/og";
import { caseStudies, getCaseStudy } from "@/constants/case-studies";

// Open Graph image for a case study, drawn like its cover tile:
// the product name on the site's light gray card.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return new Response("Not found", { status: 404 });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ffffff",
          padding: 48,
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#f5f5f5",
            border: "2px solid #e5e5e5",
            borderRadius: 24,
          }}
        >
          <div style={{ fontSize: 120, fontWeight: 700, letterSpacing: -5, color: "#262626" }}>
            {study.title}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 28,
            fontSize: 28,
            color: "#737373",
          }}
        >
          <span>Case study</span>
          <span>Saifullah Khan | AI &amp; Full-Stack Engineer</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
