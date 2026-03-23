"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Briefcase, Settings, Sparkles, LogOut } from "lucide-react";

export default function AdminDashboard() {
  const router = useRouter();
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (!token) {
      router.push("/admin");
    } else {
      setIsAuth(true);
    }
  }, [router]);

  if (!isAuth) return null;

  const navItems = [
    { name: "Overview", href: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Projects", href: "/admin/projects", icon: Briefcase },
    { name: "Services", href: "/admin/services", icon: Settings },
    { name: "Settings", href: "/admin/settings", icon: Settings },
    { name: "AI Knowledge", href: "/admin/knowledge", icon: Sparkles },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 p-6">
        <div className="mb-8 font-bold text-xl tracking-tighter">PK Admin</div>
        <nav className="space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-muted-foreground hover:bg-white/5 hover:text-white transition-colors"
            >
              <item.icon size={18} />
              {item.name}
            </Link>
          ))}
        </nav>
        
        <button 
          onClick={() => {
            localStorage.removeItem("admin_token");
            router.push("/admin");
          }}
          className="mt-auto flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-destructive hover:bg-destructive/10"
        >
          <LogOut size={18} />
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10">
        <header className="mb-10">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Manage your portfolio content and track impressions.</p>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
           <div className="glass rounded-3xl p-6">
             <h3 className="text-sm font-medium text-muted-foreground uppercase opacity-50">Total Projects</h3>
             <p className="mt-2 text-4xl font-bold">12</p>
           </div>
           <div className="glass rounded-3xl p-6">
             <h3 className="text-sm font-medium text-muted-foreground uppercase opacity-50">Impressions (24h)</h3>
             <p className="mt-2 text-4xl font-bold">156</p>
           </div>
           <div className="glass rounded-3xl p-6">
             <h3 className="text-sm font-medium text-muted-foreground uppercase opacity-50">AI Queries</h3>
             <p className="mt-2 text-4xl font-bold">42</p>
           </div>
        </div>
      </main>
    </div>
  );
}
