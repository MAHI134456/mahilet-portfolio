import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import { BlogListing } from "@/components/sections/blog-listing";

export const metadata: Metadata = {
  title: "Blog",
  description: "Writing on applied AI, LLM engineering, and lessons from shipping ML systems.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="section-container py-32">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary">Blog</span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">All Articles</h1>
        <p className="mt-4 text-muted">
          Search or filter by category to find writing on AI systems, LLMs, and engineering practice.
        </p>
      </div>
      <BlogListing posts={posts} />
    </div>
  );
}
