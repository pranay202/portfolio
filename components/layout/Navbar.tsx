"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Command } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
  { name: "Donate", href: "/donate" },
];

export function Navbar() {
  return (
    <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
      <nav className="glass flex items-center gap-6 rounded-full px-6 py-3 shadow-xl">
        <Link href="/" className="text-xl font-bold tracking-tighter">
          PK.
        </Link>
        
        <div className="hidden md:flex items-center space-x-8">
            <Link href="/#experience" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors tracking-tighter uppercase font-black opacity-60">Experience</Link>
            <Link href="/#education" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors tracking-tighter uppercase font-black opacity-60">Education</Link>
            <Link href="/#projects" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors tracking-tighter uppercase font-black opacity-60">Projects</Link>
            <Link href="/#services" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors tracking-tighter uppercase font-black opacity-60">Services</Link>
            <Link href="/#contact" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors tracking-tighter uppercase font-black opacity-60">Contact</Link>
          </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-1"
          >
            <Command size={14} />
            <span className="text-xs">L</span>
          </Button>
        </div>
      </nav>
    </header>
  );
}
