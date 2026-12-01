"use client";

import { motion } from "framer-motion";
import { FlaskConical } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { researchInterests } from "@/content/data";

export function Research() {
  return (
    <section id="research" className="section-container py-24 sm:py-32">
      <SectionHeading
        eyebrow="Research"
        title="What I'm researching"
        description="Open questions I keep coming back to, at the intersection of AI systems and responsible deployment."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {researchInterests.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
          >
            <Card className="h-full hover:-translate-y-1 hover:shadow-xl">
              <FlaskConical className="h-6 w-6 text-accent" />
              <h3 className="mt-4 text-sm font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
