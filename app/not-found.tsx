"use client";

import { motion } from "framer-motion";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="section-container flex min-h-[80vh] flex-col items-center justify-center py-32 text-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="font-mono text-8xl font-bold text-gradient">404</p>
        <h1 className="mt-4 text-2xl font-semibold">This page went missing during inference</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">
          The page you&apos;re looking for doesn&apos;t exist or may have moved. Let&apos;s get you
          back on track.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="/">
            <Home className="h-4 w-4" /> Back to Home
          </Button>
          <Button href="/blog" variant="outline">
            <ArrowLeft className="h-4 w-4" /> Visit the Blog
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
