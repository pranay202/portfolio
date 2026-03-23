"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, FileUp, Loader2 } from "lucide-react";

export default function AdminKnowledge() {
  const [content, setContent] = useState("");
  const [source, setSource] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      const res = await fetch("/api/admin/knowledge", {
        method: "POST",
        body: JSON.stringify({ content, source }),
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setContent("");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-10">
      <h1 className="mb-2 text-3xl font-bold flex items-center gap-2">
        <Sparkles className="text-primary" />
        AI Knowledge Base
      </h1>
      <p className="mb-10 text-muted-foreground">Train your assistant by adding context about your portfolio.</p>

      <form onSubmit={handleUpload} className="glass max-w-2xl space-y-6 rounded-3xl p-8">
        <div>
          <label className="mb-2 block text-sm font-medium">Source Document Name</label>
          <input
            placeholder="e.g. Resume, About Me, Project Details"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="w-full rounded-2xl bg-white/5 border border-white/10 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
        </div>
        
        <div>
          <label className="mb-2 block text-sm font-medium">Content / Chunk Text</label>
          <textarea
            placeholder="Paste the text here..."
            rows={8}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full rounded-2xl bg-white/5 border border-white/10 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        {success && <p className="text-sm text-green-500">Embedding generated and stored successfully!</p>}

        <Button type="submit" disabled={loading} className="w-full rounded-2xl py-6 flex items-center gap-2">
          {loading ? <Loader2 className="animate-spin" /> : <FileUp size={18} />}
          {loading ? "Processing..." : "Generate Embedding & Save"}
        </Button>
      </form>
    </div>
  );
}
