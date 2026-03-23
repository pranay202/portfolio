"use client";

import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function AdminProjects() {
  return (
    <div className="p-10">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-bold">Projects</h1>
          <p className="text-muted-foreground">Add, edit, or remove projects from your portfolio.</p>
        </div>
        <Button className="rounded-full flex items-center gap-2">
          <Plus size={18} />
          Add Project
        </Button>
      </div>

      <div className="glass overflow-hidden rounded-3xl">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/10 text-muted-foreground">
            <tr>
              <th className="px-6 py-4">Title</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/5">
              <td className="px-6 py-4 font-medium">AI-Powered CRM</td>
              <td className="px-6 py-4">
                <span className="rounded-full bg-green-500/20 px-3 py-1 text-green-500 font-bold text-[10px]">FEATURED</span>
              </td>
              <td className="px-6 py-4">
                <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">Edit</Button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
