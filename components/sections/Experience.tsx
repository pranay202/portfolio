"use client";

import { motion } from "framer-motion";
import { FadeInWhenVisible } from "@/components/ui/ParallaxWrapper";

const experiences = [
  {
    company: "Leadows Technologies",
    role: "Full Stack Software Engineer",
    period: "Aug 2023 – Present",
    location: "Nagpur, India",
    description: [
      "Redesigned legacy SMS processing system with queueing, retry, fallback mechanisms, and multi-threading, doubling throughput and reducing costs by 64%.",
      "Solved critical MySQL DB locking issues, unlocking 800% scalability; optimized infra from 64GB RAM to 32GB RAM with 2x performance.",
      "Built on-demand dynamic server provisioning system post-execution, achieving 90% cloud cost reduction and 99.9% availability.",
      "Developed inventory automation (Scan & Load, AWB generation), reducing manual handling by 20+ minutes per product and boosting revenue by 25%.",
      "Developed scalable WhatsApp payment middleware for a government chatbot, enabling secure transactions and boosting revenue by 30%.",
    ],
  },
  {
    company: "Swagstay",
    role: "Full-Stack Developer",
    period: "Jan 2022 – Jun 2023",
    location: "Nagpur, India",
    description: [
      "Developed a hotel booking website with admin panel and CRM, improving operational efficiency by 30%.",
      "Integrated Fast2SMS and Google Reviews API for dynamic location search, increasing user satisfaction by 20%.",
      "Implemented custom calendar-based inventory system, improving resource management and booking process by 25%.",
      "Built and deployed a highly-performant system on AWS, handling millions of users.",
    ],
  },
];

export function Experience() {
  return (
    <div className="space-y-12">
      {experiences.map((exp, index) => (
        <FadeInWhenVisible key={exp.company}>
          <div className="glass relative overflow-hidden rounded-3xl p-8 md:p-12">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
              <div>
                <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-white/40">
                  {exp.period}
                </span>
                <h3 className="mb-1 text-3xl font-black tracking-tighter md:text-4xl text-gradient">
                  {exp.role}
                </h3>
                <p className="text-xl font-bold text-white/80">{exp.company}</p>
                <p className="mb-6 text-sm text-white/40">{exp.location}</p>
              </div>
            </div>
            
            <ul className="grid gap-4 md:grid-cols-1">
              {exp.description.map((item, i) => (
                <li key={i} className="flex items-start gap-4 text-muted-foreground leading-relaxed">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white/20" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </FadeInWhenVisible>
      ))}
    </div>
  );
}
