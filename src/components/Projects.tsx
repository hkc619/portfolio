"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ProjectModal from "@/components/ProjectModal";
import { Project, PROJECTLISTS, C_PROJECTLISTS } from "@/data/project";

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [open, setOpen] = useState(false);

  const close = () => {
    setOpen(false);
    // 等動畫結束再清空，避免閃爍
    setTimeout(() => setSelected(null), 200);
  };

  // ESC 關閉
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <section
      id="projects"
      className="h-screen py-20 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.22)_0%,transparent_60%)] text-center"
    >
      <h2 className="text-4xl font-bold text-primary mb-10">Projects Experience</h2>
      <h3 className="text-3xl font-bold text-primary mb-10">Projects</h3>
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto px-6">
        {PROJECTLISTS.map((p) => (
          <motion.button
            key={p.id}
            type="button"
            onClick={() => {
              setSelected(p);
              setOpen(true);
            }}
            whileHover={{ y: -6 }}
            whileTap={{ scale: 0.98 }}
            className="text-left bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-sm hover:shadow-lg transition focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <h3 className="text-xl font-semibold text-primary">{p.title}</h3>
            {p.subtitle && (
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                {p.subtitle}
              </p>
            )}
            <p className="mt-4 text-gray-700 dark:text-gray-300">
              {p.description}
            </p>
            <p className="mt-4 text-sm text-primary underline underline-offset-4">
              View details →
            </p>
          </motion.button>
        ))}
      </div>
      <h3 className="text-3xl font-bold text-primary m-10">Course Projects</h3>
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto px-6">
        {C_PROJECTLISTS.map((p) => (
          <motion.button
            key={p.id}
            type="button"
            onClick={() => {
              setSelected(p);
              setOpen(true);
            }}
            whileHover={{ y: -6 }}
            whileTap={{ scale: 0.98 }}
            className="text-left bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-sm hover:shadow-lg transition focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <h3 className="text-xl font-semibold text-primary">{p.title}</h3>
            {p.subtitle && (
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                {p.subtitle}
              </p>
            )}
            <p className="mt-4 text-gray-700 dark:text-gray-300">
              {p.description}
            </p>
            <p className="mt-4 text-sm text-primary underline underline-offset-4">
              View details →
            </p>
          </motion.button>
        ))}
      </div>

      <ProjectModal project={selected} isOpen={open} onClose={close} />
    </section>
  );
}
