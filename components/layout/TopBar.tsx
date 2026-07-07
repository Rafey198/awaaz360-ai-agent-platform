"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mic, Menu } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const mobileLinks = [
  { href: "/", label: "Home" },
  { href: "/case", label: "Case" },
  { href: "/pitch", label: "Pitch" },
  { href: "/documents", label: "Docs" },
  { href: "/architecture", label: "Arch" },
];

export function TopBar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-xl lg:hidden">
      <div className="flex items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-emerald-500">
            <Mic className="h-4 w-4 text-slate-950" />
          </div>
          <span className="font-bold text-white">Awaaz360</span>
        </Link>
        <Menu className="h-5 w-5 text-slate-400" />
      </div>
      <nav className="flex gap-1 overflow-x-auto px-4 pb-3">
        {mobileLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "whitespace-nowrap rounded-full px-3 py-1 text-xs",
              pathname === link.href
                ? "bg-cyan-500/20 text-cyan-300"
                : "text-slate-400"
            )}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
