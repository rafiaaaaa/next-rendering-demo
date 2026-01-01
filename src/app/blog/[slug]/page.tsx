import { blogs } from "@/lib/blog";

export function generateStaticParams() {
  return blogs.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogDetail({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;

  const post = blogs.find((p) => p.slug === slug);
  return <h1>{post?.title}</h1>;
}
