"use client";

import { Bell, Search, User } from "lucide-react";

export function Header({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between mb-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-white">{title}</h2>
        <p className="text-zinc-400">Welcome back, here&apos;s what&apos;s happening.</p>
      </div>
      <div className="flex items-center gap-x-4">
        <button className="p-2 text-zinc-400 hover:text-white transition rounded-full hover:bg-white/5">
          <Search className="w-5 h-5" />
        </button>
        <button className="p-2 text-zinc-400 hover:text-white transition rounded-full hover:bg-white/5 relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full border-2 border-[#050505]"></span>
        </button>
        <div className="w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-400">
          <User className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
}
