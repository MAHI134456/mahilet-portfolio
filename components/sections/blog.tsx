"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { BlogPostMeta } from "@/types";

export function Blog({ posts }: { posts: BlogPostMeta[] }) {
  return (
    <section id="blog" className="section-container py-24 sm:py-32">
      <SectionHeading
        eyebrow="Blog"
        title="Notes from the field"
        description="Writing on applied AI, LLM engineering, and lessons from shipping ML systems."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {posts.map((post, index) => (
          <motion.div
            key={post.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <a href={`/blog/${post.slug}`} className="focus-ring block h-full rounded-2xl">
              <Card className="flex h-full flex-col hover:-translate-y-1 hover:shadow-xl">
                <Badge className="w-fit">{post.category}</Badge>
                <h3 className="mt-4 text-base font-semibold leading-snug">{post.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{post.excerpt}</p>
                <div className="mt-5 flex items-center gap-4 text-xs text-muted">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {new Date(post.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime}
                  </span>
                </div>
              </Card>
            </a>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Button href="/blog" variant="outline">
          View All Articles <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </section>
  );
}
