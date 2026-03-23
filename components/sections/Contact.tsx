"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSuccess(true);
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setSuccess(false), 5000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-4">
      <div className="container mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="glass max-w-5xl mx-auto rounded-[32px] overflow-hidden shadow-2xl flex flex-col md:flex-row relative"
        >
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="md:w-1/3 bg-white/[0.02] p-10 md:p-14 border-b md:border-b-0 md:border-r border-white/5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-8 text-white opacity-60">
                <Mail size={22} />
                <span className="font-black text-xs tracking-[0.2em] uppercase">Connect</span>
              </div>
              <h2 className="text-4xl font-black mb-6 tracking-tighter leading-none">LET'S <br /> COLLABORATE.</h2>
              <p className="text-muted-foreground font-medium text-lg leading-relaxed opacity-70">
                Have a vision? Let's engineer it together.
              </p>
            </div>
            
            <div className="mt-12 pt-12 border-t border-white/5">
              <p className="text-[10px] font-black tracking-widest text-white/30 mb-2 uppercase">Availability</p>
              <p className="font-black text-lg">Under 24 hours</p>
            </div>
          </div>

          <div className="md:w-2/3 p-10 md:p-14">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black tracking-widest text-white/30 uppercase ml-1">Full Name</label>
                  <input
                    type="text"
                    placeholder="E.g. John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-2xl bg-white/[0.03] border border-white/10 px-6 py-5 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all font-bold text-white placeholder:text-white/20"
                    required
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black tracking-widest text-white/30 uppercase ml-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-2xl bg-white/[0.03] border border-white/10 px-6 py-5 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all font-bold text-white placeholder:text-white/20"
                    required
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black tracking-widest text-white/30 uppercase ml-1">Message</label>
                <textarea
                  rows={5}
                  placeholder="Tell me about your project or inquiry..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded-2xl bg-white/[0.03] border border-white/10 px-6 py-5 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all font-bold text-white placeholder:text-white/20 resize-none"
                  required
                />
              </div>
              
              {success && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }} 
                  animate={{ opacity: 1, x: 0 }} 
                  className="p-4 bg-white/5 rounded-xl border border-white/10 text-white font-bold flex items-center gap-3"
                >
                  <div className="h-2 w-2 rounded-full bg-white animate-pulse" />
                  Message sent successfully.
                </motion.div>
              )}

              <Button disabled={loading} className="w-full md:w-auto rounded-full px-12 py-8 text-lg font-black bg-white text-black hover:bg-white/90 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-2xl">
                {loading ? <Loader2 className="animate-spin mr-2" /> : <Send size={20} className="mr-2" />}
                {loading ? "SENDING..." : "DISPATCH MESSAGE"}
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
