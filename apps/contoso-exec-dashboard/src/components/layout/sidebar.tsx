"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import {
  Target,
  BarChart3,
  Activity,
  Users,
  LayoutDashboard,
  Ship,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/goals", label: "Goals & OKRs", icon: Target },
  { href: "/dashboard/sprint", label: "Sprint Intelligence", icon: BarChart3 },
  { href: "/dashboard/activity", label: "PR Activity", icon: Activity },
  { href: "/dashboard/stakeholders", label: "Stakeholder Map", icon: Users },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-64 flex-col border-r bg-sidebar text-sidebar-foreground">
      <div className="flex h-14 items-center gap-2 px-4">
        <Ship className="h-6 w-6 text-sidebar-primary" />
        <span className="text-lg font-bold">ShipIQ</span>
      </div>

      <Separator />

      <nav className="flex-1 space-y-1 p-3">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground",
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t p-4">
        <div className="rounded-md bg-sidebar-accent/50 p-3">
          <p className="text-xs font-medium">ShipIQ v0.1.0</p>
          <p className="text-xs text-sidebar-foreground/60 mt-1">
            Powered by GitHub Copilot SDK + Work IQ
          </p>
        </div>
      </div>
    </aside>
  );
}
