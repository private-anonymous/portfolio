"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/content/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 px-6 bg-luxe-gris">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="font-serif text-4xl md:text-5xl font-bold tracking-tight mb-4"
        >
          Projets sélectionnés
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg text-luxe-noir/80 mb-16 max-w-2xl"
        >
          Une sélection de projets qui illustrent ma vision de la communication.
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:[grid md:grid-cols-2 lg:grid-cols-3 gap-8>*:nth-child(1)]:col-span-2 md:[grid md:grid-cols-2 lg:grid-cols-3 gap-8>*:nth-child(1)]:row-span-1 md:[grid md:grid-cols-2 lg:grid-cols-3 gap-8>*:nth-child(3)]:translate-y-8">
          {portfolio.projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl overflow-hidden shadow-md shadow-luxe-bordeaux/10 hover:shadow-xl hover:shadow-luxe-or/20 transition-shadow cursor-pointer group"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center relative overflow-hidden">
                <span className="text-luxe-or text-sm">Image du projet</span>
                <div className="absolute inset-0 bg-luxe-noir/0 group-hover:bg-luxe-bordeaux/5 transition-colors" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif font-semibold mb-2">{project.title}</h3>
                <p className="text-luxe-noir/80 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-luxe-ivoire text-luxe-noir/80 px-3 py-1 rounded-full"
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
