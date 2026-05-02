"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  Users, 
  Send, 
  Rocket,
  BarChart3, 
  Settings
} from "lucide-react";
import { motion } from "framer-motion";

const routes = [
  {
    icon: LayoutDashboard,
    href: "/dashboard",
    label: "Home"
  },
  {
    icon: Users,
    href: "/leads",
    label: "Leads"
  },
  {
    icon: Send,
    href: "/outreach",
    label: "Outreach"
  },
  {
    icon: Rocket,
    href: "/funnels",
    label: "Funnels"
  },
  {
    icon: BarChart3,
    href: "/analytics",
    label: "Stats"
  },
  {
    icon: Settings,
    href: "/settings",
    label: "Config"
  },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 glass-effect border-t border-white/5 z-50 px-6">
      <div className="flex items-center justify-between h-full">
        {routes.map((route) => (
          <Link
            key={route.href}
            href={route.href}
            className={cn(
              "relative flex flex-col items-center justify-center transition-colors duration-200",
              pathname === route.href ? "text-forge-gold" : "text-zinc-500"
            )}
          >
            <route.icon className="w-6 h-6" />
            <span className="text-[10px] mt-1 font-medium">{route.label}</span>
            {pathname === route.href && (
              <motion.div
                layoutId="active-bottom-nav"
                className="absolute -top-1 w-8 h-1 bg-forge-gold rounded-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              />
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
