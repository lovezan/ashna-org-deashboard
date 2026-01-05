"use client";

/**
 * App Layout Component
 * Main layout wrapper that provides sidebar, navbar, and content area
 * Handles responsive behavior for mobile and desktop views
 */
import { useState } from "react";
import { cn } from "@/lib/utils";
import { AppSidebar } from "./AppSidebar";
import { AppNavbar } from "./AppNavbar";
import { MobileSidebarTrigger } from "./MobileSidebarTrigger";

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  // State for sidebar collapse (desktop) and mobile menu open/close
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSidebarCollapsed, setMobileSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-content">
      {/* Desktop Sidebar - Only visible on large screens */}
      <aside className="hidden lg:block fixed left-0 top-0 z-40 h-screen">
        <AppSidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
      </aside>

      {/* Mobile Sidebar Overlay - Dark backdrop when mobile menu is open */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm lg:hidden transition-opacity duration-300"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Sidebar - Slides in from left on mobile, hidden by default */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 h-screen lg:hidden",
          "bg-sidebar border-r border-sidebar-border shadow-soft",
          "transition-all duration-300 ease-in-out",
          "overflow-hidden",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
          mobileSidebarCollapsed ? "w-[68px]" : "w-[240px]"
        )}
      >
        <AppSidebar 
          collapsed={mobileSidebarCollapsed} 
          onToggle={() => setMobileSidebarCollapsed(!mobileSidebarCollapsed)} 
          onLinkClick={() => setMobileOpen(false)}
        />
      </aside>

      {/* Desktop Navbar - Top navigation bar for large screens */}
      <div className="hidden lg:block">
        <AppNavbar sidebarCollapsed={sidebarCollapsed} />
      </div>

      {/* Mobile Navbar - Simplified header for mobile */}
      <header className="fixed top-0 left-0 right-0 z-20 h-16 bg-navbar border-b border-navbar-border flex items-center justify-between px-4 lg:hidden">
        <span className="font-semibold text-foreground">Ashna AI</span>
        <span className="text-sm text-muted-foreground">Ashna School</span>
      </header>

      {/* Mobile Sidebar Trigger - Floating button to toggle mobile menu */}
      <MobileSidebarTrigger 
        onClick={() => setMobileOpen(!mobileOpen)} 
        isOpen={mobileOpen}
      />

      {/* Main Content Area - Adjusts padding based on sidebar state */}
      <main
        className={cn(
          "min-h-screen pt-16 transition-[padding-left] duration-300 ease-in-out",
          "lg:pt-16",
          sidebarCollapsed ? "lg:pl-[68px]" : "lg:pl-[240px]"
        )}
      >
        <div className="p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
