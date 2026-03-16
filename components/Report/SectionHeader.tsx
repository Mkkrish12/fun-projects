"use client";

import type { LucideIcon } from "lucide-react";

interface SectionHeaderProps {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ icon: Icon, title, subtitle }: SectionHeaderProps) {
  return (
    <header>
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0EA5E9]/15 text-[#0EA5E9]">
          <Icon className="h-6 w-6" aria-hidden />
        </div>
        <div>
          <h2 className="text-xl font-bold tracking-tight text-[#0F172A] md:text-2xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 text-sm leading-relaxed text-[#64748B]">{subtitle}</p>
          )}
        </div>
      </div>
    </header>
  );
}
