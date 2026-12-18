"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/content/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 px-6 bg-gradient-to-b from-kawaii-cream to-purple-50">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4"
        >
          Projets sélectionnés
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg text-kawaii-ink/60 mb-16 max-w-2xl"
        >
          Une sélection de projets qui illustrent ma vision de la communication.
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolio.projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl overflow-hidden shadow-md shadow-kawaii-purple/10 hover:shadow-xl hover:shadow-kawaii-pink/20 transition-shadow cursor-pointer group"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center relative overflow-hidden">
                <span className="text-kawaii-ink/30 text-sm">Image du projet</span>
                <div className="absolute inset-0 bg-kawaii-ink/0 group-hover:bg-kawaii-purple/5 transition-colors" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-display font-semibold mb-2">{project.title}</h3>
                <p className="text-kawaii-ink/60 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-kawaii-cream text-kawaii-ink/70 px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
