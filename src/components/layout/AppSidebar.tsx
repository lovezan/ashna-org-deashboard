"use client";

/**
 * App Sidebar Component
 * Provides navigation menu with collapsible functionality
 * Uses Next.js Link for client-side navigation
 */
import { useState } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Bot,
  Rocket,
  BarChart3,
  Settings,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const navigationItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Users", url: "/users", icon: Users },
  { title: "Agents", url: "/agents", icon: Bot },
  { title: "Deploy Agent", url: "/deploy", icon: Rocket },
  { title: "Analytics", url: "/analytics", icon: BarChart3 },
];

const bottomItems = [
  { title: "Settings", url: "/settings", icon: Settings },
  { title: "Help", url: "/help", icon: HelpCircle },
];

interface AppSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  onLinkClick?: () => void;
}

export function AppSidebar({ collapsed, onToggle, onLinkClick }: AppSidebarProps) {
  // Get current pathname from Next.js router
  const pathname = usePathname();

  // Check if a route is currently active
  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  // Navigation item component with Next.js Link
  const NavItem = ({
    item,
  }: {
    item: { title: string; url: string; icon: React.ElementType };
  }) => {
    const Icon = item.icon;
    const active = isActive(item.url);

    const content = (
      <Link
        href={item.url}
        onClick={onLinkClick}
        className={cn(
          "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors duration-150",
          "hover:bg-sidebar-accent group",
          active
            ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
            : "text-sidebar-foreground"
        )}
      >
        <Icon
          className={cn(
            "h-5 w-5 shrink-0 transition-colors duration-150",
            active ? "text-primary" : "text-muted-foreground group-hover:text-sidebar-accent-foreground"
          )}
        />
        {!collapsed && (
          <span className="text-sm">{item.title}</span>
        )}
      </Link>
    );

    // Show tooltip when sidebar is collapsed
    if (collapsed) {
      return (
        <Tooltip delayDuration={0}>
          <TooltipTrigger asChild>{content}</TooltipTrigger>
          <TooltipContent side="right" className="font-medium">
            {item.title}
          </TooltipContent>
        </Tooltip>
      );
    }

    return content;
  };

  return (
    <div
      className={cn(
        "h-full w-full bg-sidebar",
        "flex flex-col transition-[width] duration-300 ease-in-out",
        collapsed ? "w-[68px]" : "w-[240px]"
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-sidebar-border">
        
        {!collapsed && (
          <span className="font-semibold text-lg text-foreground">
            Ashna AI
          </span>
        )}
        <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-transparent shadow-glow overflow-hidden relative">
          <img 
            src="/logo.webp" 
            alt="Ashna AI" 
            className="w-full h-full object-contain"
            style={{ display: 'block', maxWidth: '100%', maxHeight: '100%' }}
            loading="eager"
          />
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navigationItems.map((item) => (
          <NavItem key={item.url} item={item} />
        ))}
      </nav>

      {/* Bottom Navigation */}
      <div className="px-3 py-4 space-y-1 border-t border-sidebar-border">
        {bottomItems.map((item) => (
          <NavItem key={item.url} item={item} />
        ))}
      </div>

      {/* Collapse Toggle */}
      <div className="px-3 py-3 border-t border-sidebar-border">
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          className={cn(
            "w-full justify-center text-muted-foreground hover:text-foreground",
            "hover:bg-sidebar-accent"
          )}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <>
              <ChevronLeft className="h-4 w-4 mr-2" />
              <span className="text-xs">Collapse</span>
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
