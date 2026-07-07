"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  FileSearch,
  FolderOpen,
  Network,
  Mic,
  Presentation,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

const links = [
  { href: "/", label: "Home", icon: Home },
  { href: "/case", label: "Case Builder", icon: FileSearch },
  { href: "/pitch", label: "Pitch Studio", icon: Presentation },
  { href: "/documents", label: "Documents", icon: FolderOpen },
  { href: "/architecture", label: "Architecture", icon: Network },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex w-64 flex-col border-r border-slate-800/60 bg-slate-950/60 backdrop-blur-xl">
      <div className="flex items-center gap-3 border-b border-slate-800/60 px-5 py-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-500">
          <Mic className="h-5 w-5 text-slate-950" />
        </div>
        <div>
          <p className="font-bold text-white">Awaaz360</p>
          <p className="text-xs text-cyan-400/80">Civic AI Command Center</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {links.map((link) => {
          const Icon = link.icon;
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all",
                active
                  ? "bg-cyan-500/10 text-cyan-300 border border-cyan-500/20"
                  : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
              )}
            >
              <Icon className="h-4 w-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-slate-800/60 p-4">
        <p className="text-xs text-slate-500">
          National AI Hackathon 2026
        </p>
        <p className="text-xs text-slate-600 mt-1">Agentic • RAG • Multi-Agent</p>
      </div>
    </aside>
  );
}
