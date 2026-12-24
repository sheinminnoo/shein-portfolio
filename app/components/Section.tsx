"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

export default function Section({
  id,
  title,
  children,
}: SectionProps) {
  return (
    <motion.section
      id={id}
      className="py-9 lg:py-12"
      initial={{ y: 18 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.55,
        ease: "easeOut",
      }}
    >
      <h3
        className="
          mb-7 flex items-center gap-6
          font-serif text-4xl font-bold
          tracking-[-0.055em]
          after:h-px after:flex-1 after:bg-current
          lg:text-6xl
        "
      >
        {title}
      </h3>

      {children}
    </motion.section>
  );
}