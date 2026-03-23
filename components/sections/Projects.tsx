"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Dev Commerce",
    description: "A webpack-bundled ecommerce app with a 1% bounce rate, featuring secure Stripe integration and advanced search/filter functionality.",
    tech: ["React.js", "MERN Stack", "Stripe", "Webpack"],
    github: "#",
    live: "#",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Medidek",
    description: "Medical Appointment Manager with role-based auth, dynamic profile management, and real-time appointment request workflows.",
    tech: ["React.js", "Node.js", "MongoDB", "JWT"],
    github: "#",
    live: "#",
    image: "https://images.unsplash.com/photo-1576091160550-217359f4ecf8?auto=format&fit=crop&q=80&w=800",
  },
];

export function Projects() {
  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => (
        <motion.div
          key={project.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          className="glass group relative overflow-hidden rounded-3xl p-1"
        >
          <div className="relative h-48 overflow-hidden rounded-2xl">
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity group-hover:opacity-100 flex items-center justify-center gap-4">
               <Button size="icon" variant="secondary" className="rounded-full">
                 <Github size={18} />
               </Button>
               <Button size="icon" variant="default" className="rounded-full">
                 <ExternalLink size={18} />
               </Button>
            </div>
          </div>
          
          <div className="p-6">
            <h3 className="mb-2 text-xl font-bold">{project.title}</h3>
            <p className="mb-4 text-sm text-muted-foreground">{project.description}</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="rounded-full bg-white/5 px-3 py-1 text-[10px] font-medium text-white/60 border border-white/5">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
