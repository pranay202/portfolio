"use client";

import { motion } from "framer-motion";
import { Code2, Cpu, Globe, Database, Smartphone, Layers } from "lucide-react";

const services = [
  {
    title: "System Design",
    description: "Designing distributed systems, microservices, and event-driven architectures for massive scale.",
    icon: Layers,
  },
  {
    title: "Cloud Infrastructure",
    description: "Optimizing AWS infra, server provisioning, and cost-efficient autoscaling solutions.",
    icon: Database,
  },
  {
    title: "Full-Stack Development",
    description: "Building high-performance applications with React, Node.js, and modern frameworks.",
    icon: Globe,
  },
  {
    title: "Performance Optimization",
    description: "Boosting system throughput and reducing latency through deep architecture overhauls.",
    icon: Cpu,
  },
];

export function Services() {
  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
      {services.map((service, index) => (
        <motion.div
          key={service.title}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          className="glass group flex flex-col items-center p-8 text-center rounded-3xl"
        >
          <div className="mb-6 rounded-2xl bg-primary/10 p-4 text-primary group-hover:scale-110 transition-transform">
            <service.icon size={32} />
          </div>
          <h3 className="mb-3 text-xl font-bold">{service.title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {service.description}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
