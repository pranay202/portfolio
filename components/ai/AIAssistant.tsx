"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Command, X, Send, Sparkles } from "lucide-react";
import { useChat } from "@ai-sdk/react";
import { UIMessage as Message } from "ai";

export function AIAssistant() {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const { messages, sendMessage, status, error } = useChat({
    api: "/api/chat",
  } as any);

  useEffect(() => {
    if (messages.length > 0) {
      console.log("Chat Messages:", messages);
    }
  }, [messages]);

  useEffect(() => {
    if (error) {
      console.error("AI Assistant Hook Error:", error);
    }
  }, [error]);

  const isLoading = status === "streaming" || status === "submitted";

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    
    const currentInput = input;
    setInput("");
    try {
      await sendMessage({
        role: "user",
        text: currentInput
      } as any);
    } catch (err) {
      console.error("Failed to send message:", err);
      setInput(currentInput); // Restore input on error
    }
  };

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "l" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  if (!mounted) return null;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass relative w-full max-w-2xl overflow-hidden rounded-3xl shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div className="flex items-center gap-2 font-bold text-primary">
                  <Sparkles size={18} />
                  <span>Portfolio Assistant</span>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-white">
                  <X size={20} />
                </button>
              </div>

              <div className="h-[400px] overflow-y-auto p-6 space-y-4">
                {messages.length === 0 && (
                  <div className="flex h-full flex-col items-center justify-center text-center text-muted-foreground">
                    <Command className="mb-4 h-12 w-12 opacity-20" />
                    <p>Ask me anything about Pranay's experience, projects, or services.</p>
                  </div>
                )}
                
                {messages.map((m: Message) => {
                  const content = m.parts
                    ?.filter((p: any) => p.type === "text")
                    .map((p: any) => p.text)
                    .join("") || "";

                  return (
                    <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                      <div className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                        m.role === "user" ? "bg-primary text-primary-foreground" : "glass"
                      }`}>
                        {content}
                      </div>
                    </div>
                  );
                })}
              </div>

              <form 
                onSubmit={handleSubmit} 
                className="border-t border-white/10 p-4"
              >
                <div className="relative">
                  <input
                    value={input}
                    onChange={handleInputChange}
                    placeholder="Ask me anything..."
                    className="w-full rounded-2xl bg-white/5 border border-white/10 px-6 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-primary/50 text-white"
                  />
                  <button
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    className="absolute right-2 top-1.5 rounded-xl bg-primary px-3 py-1.5 text-primary-foreground hover:opacity-90 disabled:opacity-50"
                  >
                    <Send size={18} />
                  </button>
                </div>
                {error && (
                  <p className="mt-2 text-xs text-red-400">
                    Failed to send message. Please try again.
                  </p>
                )}
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
