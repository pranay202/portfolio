"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const education = [
  {
    school: "S.B. Jain Institute of Technology",
    degree: "BE (Computer Science)",
    period: "Jun 2023",
    location: "Nagpur",
    grade: "Avg. CGPA: 7.5/10",
  },
  {
    school: "Shri Shivaji Science",
    degree: "HSC (PCMB)",
    period: "Mar 2019",
    location: "Nagpur, MH",
    grade: "Percentage: 68.15",
  },
];

export function Education() {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {education.map((edu, index) => (
        <motion.div
          key={edu.school}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          className="glass flex flex-col p-8 rounded-3xl relative overflow-hidden group"
        >
          <div className="mb-6 rounded-2xl bg-white/5 p-4 w-fit text-white group-hover:scale-110 transition-transform">
            <GraduationCap size={24} />
          </div>
          <span className="mb-2 text-xs font-bold uppercase tracking-widest text-white/40">
            {edu.period}
          </span>
          <h3 className="mb-1 text-2xl font-black tracking-tighter text-gradient">
            {edu.degree}
          </h3>
          <p className="text-lg font-bold text-white/80">{edu.school}</p>
          <p className="mt-4 text-sm font-medium text-white/60">{edu.location} • {edu.grade}</p>
          
          <div className="absolute -right-4 -bottom-4 opacity-[0.03] rotate-12">
            <GraduationCap size={160} />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
