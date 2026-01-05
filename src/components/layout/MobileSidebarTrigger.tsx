/**
 * Mobile Sidebar Trigger Component
 * Floating action button to toggle the mobile sidebar menu
 * Only visible on mobile/tablet screens
 */
"use client";

import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

interface MobileSidebarTriggerProps {
  onClick: () => void;
  isOpen: boolean;
}

export function MobileSidebarTrigger({ onClick, isOpen }: MobileSidebarTriggerProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "fixed bottom-6 right-6 z-50 lg:hidden",
        "flex items-center justify-center w-14 h-14 rounded-full",
        "bg-primary text-primary-foreground shadow-glow",
        "transition-all duration-200 hover:scale-105 active:scale-95",
        "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
      )}
      aria-label={isOpen ? "Close sidebar" : "Open sidebar"}
    >
      {isOpen ? (
        <X className="w-6 h-6" />
      ) : (
        <Menu className="w-6 h-6" />
      )}
    </button>
  );
}
