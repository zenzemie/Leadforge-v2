"use client";

import { Sidebar } from "./Sidebar";
import { MobileNav } from "./MobileNav";
import { motion, AnimatePresence } from "framer-motion";

export function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-full relative">
      <div className="hidden h-full md:flex md:w-72 md:flex-col md:fixed md:inset-y-0 z-[80] bg-zinc-900">
        <Sidebar />
      </div>
      <main className="md:pl-72 pb-16 md:pb-0 min-h-screen bg-[#050505]">
        <AnimatePresence mode="wait">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="p-4 md:p-8"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
      <MobileNav />
    </div>
  );
}
