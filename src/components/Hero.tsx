// src/components/Hero.tsx
"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center px-6">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-6xl font-bold"
      >
        Hi, I’m Aman 👋
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="mt-6 text-lg max-w-2xl"
      >
        Aspiring Data Scientist passionate about analyzing data, uncovering
        insights, and building data-driven solutions using Python, SQL, and
        visualization tools.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-8 flex gap-4"
      >
        <a
          href="#projects"
          className="px-6 py-3 rounded-md bg-black text-white dark:bg-white dark:text-black"
        >
          View Projects
        </a>
        <a
          href="/resume.pdf"
          className="px-6 py-3 rounded-md border"
        >
          Resume
        </a>
      </motion.div>
    </section>
  );
}
