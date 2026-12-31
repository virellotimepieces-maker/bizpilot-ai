import { sitemapXml } from "@/lib/marketing/site";

export const dynamic = "force-dynamic";

export async function GET() {
  const xml = sitemapXml();
  const body = new TextEncoder().encode(xml);
  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Content-Length": String(body.byteLength),
      "Cache-Control": "public, max-age=0, must-revalidate",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
