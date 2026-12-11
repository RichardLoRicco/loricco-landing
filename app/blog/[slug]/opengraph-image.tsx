import { getAllPosts, getPostBySlug } from "@/content/posts";
import { renderPostOgImage } from "@/app/lib/og";

export const alt = "LoRicco & Co. working note";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return renderPostOgImage(getPostBySlug(slug));
}
