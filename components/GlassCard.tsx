// components/GlassCard.tsx
"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";

const MotionDiv = motion.div as React.FC<HTMLMotionProps<"div"> & React.HTMLAttributes<HTMLDivElement>>;

export default function GlassCard({ title, desc }: { title: string; desc: string }) {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-card p-6 liquid-radius outline-1 shadow-figma-soft"
    >
      <h4 className="text-lg font-semibold mb-2">{title}</h4>
      <p className="text-sm text-slate-300">{desc}</p>
    </MotionDiv>
  );
}
