"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { MoveRight } from "lucide-react";
import { FadeInWhenVisible } from "@/components/ui/ParallaxWrapper";

export function Hero() {
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);

  if (!mounted) {
    return <section ref={containerRef} className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20" />;
  }

  return (
    <section ref={containerRef} className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20">
      {/* Dynamic Background Layers */}
      <motion.div style={{ y: y1 }} className="grid-background absolute inset-0 -z-10" />
      
      <motion.div 
        style={{ y: y2 }}
        className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-white/5 rounded-full blur-[140px] -z-10" 
      />
      <motion.div 
        style={{ y: y1 }}
        className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-white/5 rounded-full blur-[140px] -z-10" 
      />

      <FadeInWhenVisible className="container relative z-10 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-10 w-fit rounded-full border border-white/10 bg-white/5 px-6 py-2 text-xs font-bold uppercase tracking-widest text-white/60 glow-primary"
        >
          Engineering Excellence
        </motion.div>
        
        <h1 className="text-gradient mb-8 text-6xl font-black tracking-tighter md:text-8xl lg:text-[10rem] leading-[0.9]">
          PRANAY <br /> KHARABE.
        </h1>
        
        <p className="mx-auto mb-12 max-w-2xl text-xl text-muted-foreground font-medium md:text-2xl opacity-80">
          Senior Software Engineer specializing in distributed architectures and high-performance backend systems.
        </p>
        
        <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
          <Button size="lg" className="rounded-full px-10 py-8 text-lg font-black bg-white text-black hover:bg-white/90 transition-all hover:scale-105 active:scale-95" asChild>
            <a href="#projects">
              PROJECTS <MoveRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
          <Button size="lg" variant="outline" className="rounded-full border-white/10 px-10 py-8 text-lg font-black glass hover:bg-white/5 transition-all" asChild>
            <a href="#contact">GET IN TOUCH</a>
          </Button>
        </div>
      </FadeInWhenVisible>
      
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30">
        <span className="text-[10px] font-bold tracking-[0.3em] uppercase">Scroll</span>
        <div className="h-20 w-[1px] bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
}
