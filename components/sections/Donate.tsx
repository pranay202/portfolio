"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Coffee, Heart, CreditCard, ChevronDown, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const supportMethods = [
  {
    id: "bmc",
    name: "Buy Me A Coffee",
    description: "Support my work with a one-time donation.",
    icon: Coffee,
    link: "https://buymeacoffee.com/pranay",
    color: "text-white",
    bgColor: "bg-white/5",
  },
  {
    id: "patreon",
    name: "Patreon",
    description: "Join my community for exclusive updates.",
    icon: Heart,
    link: "https://patreon.com/pranay",
    color: "text-white",
    bgColor: "bg-white/5",
  },
  {
    id: "paypal",
    name: "PayPal",
    description: "Direct support via secure payment.",
    icon: CreditCard,
    link: "https://paypal.me/pranay",
    color: "text-white",
    bgColor: "bg-white/5",
  },
];

export function Donate() {
  const [selected, setSelected] = useState(supportMethods[0]);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="donate" className="py-32 px-4 relative overflow-hidden">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="text-gradient mb-8 text-4xl font-black md:text-7xl tracking-tighter uppercase">Support Work</h2>
        <p className="mb-16 text-muted-foreground text-xl font-medium opacity-70">
          Enabling the next generation of open-source AI tools.
        </p>

        <div className="glass max-w-xl mx-auto rounded-[32px] p-10 md:p-14 shadow-2xl space-y-10 relative z-10 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          
          <div className="space-y-4">
            <label className="text-[10px] font-black tracking-widest text-white/40 block text-left uppercase ml-2">Method</label>
            <div className="relative">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between glass px-6 py-5 rounded-2xl hover:bg-white/5 transition-all text-left group"
              >
                <div className="flex items-center gap-4">
                  <div className={`p-2.5 rounded-xl ${selected.bgColor} border border-white/10`}>
                    <selected.icon size={22} className={selected.color} />
                  </div>
                  <span className="font-bold text-lg">{selected.name}</span>
                </div>
                <ChevronDown className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""} opacity-40`} />
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.98 }}
                    className="absolute top-full left-0 right-0 mt-3 glass rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-50 p-2"
                  >
                    {supportMethods.map((method) => (
                      <button
                        key={method.id}
                        onClick={() => {
                          setSelected(method);
                          setIsOpen(false);
                        }}
                        className="w-full flex items-center justify-between px-5 py-4 hover:bg-white/5 rounded-xl transition-all"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`p-2 rounded-lg ${method.bgColor} border border-white/5`}>
                            <method.icon size={18} className={method.color} />
                          </div>
                          <span className={`text-sm ${selected.id === method.id ? "font-black text-white" : "font-medium text-white/40"}`}>
                            {method.name}
                          </span>
                        </div>
                        {selected.id === method.id && <Check size={16} className="text-white" />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="space-y-2 text-left bg-white/[0.03] p-8 rounded-2xl border border-white/5">
             <p className="text-sm text-white/60 font-medium leading-relaxed">{selected.description}</p>
          </div>

          <Button asChild className="w-full rounded-2xl py-8 text-lg font-black bg-white text-black hover:bg-white/90 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-2xl">
            <a href={selected.link} target="_blank" rel="noopener noreferrer">
               SUPPORT VIA {selected.name.toUpperCase()}
            </a>
          </Button>
        </div>
      </div>
      
      {/* Dynamic Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.03] rounded-full blur-[140px] -z-10" />
    </section>
  );
}
