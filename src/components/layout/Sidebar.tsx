"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  Users, 
  Send, 
  BarChart3, 
  Settings, 
  Rocket,
  PlusCircle,
  LifeBuoy
} from "lucide-react";
import { motion } from "framer-motion";

const routes = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard",
    color: "text-forge-gold",
  },
  {
    label: "Leads",
    icon: Users,
    href: "/leads",
    color: "text-blue-500",
  },
  {
    label: "Outreach",
    icon: Send,
    href: "/outreach",
    color: "text-purple-500",
  },
  {
    label: "Funnels",
    icon: Rocket,
    href: "/funnels",
    color: "text-emerald-500",
  },
  {
    label: "Analytics",
    icon: BarChart3,
    href: "/analytics",
    color: "text-orange-500",
  },
  {
    label: "Settings",
    icon: Settings,
    href: "/settings",
  },
  {
    label: "Support",
    icon: LifeBuoy,
    href: "/support",
    color: "text-emerald-500",
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="space-y-4 py-4 flex flex-col h-full bg-[#0a0a0a] text-white border-r border-[#1a1a1a]">
      <div className="px-3 py-2 flex-1">
        <Link href="/dashboard" className="flex items-center pl-3 mb-14">
          <div className="relative w-8 h-8 mr-4 premium-gradient rounded-lg flex items-center justify-center">
            <Rocket className="w-5 h-5 text-black" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">
            LeadForge <span className="gold-text-gradient">AI</span>
          </h1>
        </Link>
        <div className="space-y-1">
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className={cn(
                "text-sm group flex p-3 w-full justify-start font-medium cursor-pointer hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200 relative",
                pathname === route.href ? "text-white bg-white/10" : "text-zinc-400",
              )}
            >
              <div className="flex items-center flex-1">
                <route.icon className={cn("h-5 w-5 mr-3", route.color)} />
                {route.label}
              </div>
              {pathname === route.href && (
                <motion.div
                  layoutId="active-nav"
                  className="absolute left-0 w-1 h-6 bg-forge-gold rounded-r-full"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </Link>
          ))}
        </div>
      </div>
      <div className="px-3 mt-auto">
        <div className="bg-forge-gold/10 border border-forge-gold/20 rounded-xl p-4 mb-4">
          <div className="flex items-center gap-x-2 mb-2">
            <div className="p-1 bg-forge-gold rounded-md text-black">
              <PlusCircle className="w-4 h-4" />
            </div>
            <p className="text-xs font-semibold text-forge-gold uppercase tracking-wider">
              Pro Plan
            </p>
          </div>
          <p className="text-xs text-zinc-400 mb-4">
            You have 1,240 lead credits left this month.
          </p>
          <button className="w-full bg-forge-gold hover:bg-forge-gold-light text-black text-xs py-2 rounded-lg font-bold transition">
            Upgrade Credits
          </button>
        </div>
      </div>
    </div>
  );
}
