"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Save, Settings as SettingsIcon } from "lucide-react";

export default function AdminSettings() {
  const [toggles, setToggles] = useState({
    ai_enabled: true,
    blog_enabled: false,
    donate_enabled: true,
    analytics_enabled: true,
  });

  const handleToggle = (key: keyof typeof toggles) => {
    setToggles({ ...toggles, [key]: !toggles[key] });
  };

  return (
    <div className="p-10">
      <h1 className="mb-2 text-3xl font-bold flex items-center gap-2">
        <SettingsIcon className="text-primary" />
        Site Settings
      </h1>
      <p className="mb-10 text-muted-foreground">Manage feature flags and global configuration.</p>

      <div className="glass max-w-2xl space-y-8 rounded-3xl p-8">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold">AI Portfolio Assistant</h3>
              <p className="text-sm text-muted-foreground">Enable the RAG-based chat floating panel.</p>
            </div>
            <input 
              type="checkbox" 
              checked={toggles.ai_enabled} 
              onChange={() => handleToggle("ai_enabled")}
              className="h-6 w-6 rounded-full accent-primary"
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold">Donations</h3>
              <p className="text-sm text-muted-foreground">Show the donate link and page.</p>
            </div>
            <input 
              type="checkbox" 
              checked={toggles.donate_enabled} 
              onChange={() => handleToggle("donate_enabled")}
              className="h-6 w-6 rounded-full accent-primary"
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold">Blog Section</h3>
              <p className="text-sm text-muted-foreground">Enable the optional blog/writing page.</p>
            </div>
            <input 
              type="checkbox" 
              checked={toggles.blog_enabled} 
              onChange={() => handleToggle("blog_enabled")}
              className="h-6 w-6 rounded-full accent-primary"
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold">GA4 Analytics</h3>
              <p className="text-sm text-muted-foreground">Inject Google Analytics tracking code.</p>
            </div>
            <input 
              type="checkbox" 
              checked={toggles.analytics_enabled} 
              onChange={() => handleToggle("analytics_enabled")}
              className="h-6 w-6 rounded-full accent-primary"
            />
          </div>
        </div>

        <Button className="w-full rounded-2xl py-6 flex items-center gap-2 mt-4">
          <Save size={18} />
          Save Changes
        </Button>
      </div>
    </div>
  );
}
