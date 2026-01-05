/**
 * App Navbar Component
 * Top navigation bar displayed on desktop screens
 * Shows current institution info and user profile
 */
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Building2 } from "lucide-react";

interface AppNavbarProps {
  sidebarCollapsed: boolean;
}

export function AppNavbar({ sidebarCollapsed }: AppNavbarProps) {
  return (
    <header
      className={cn(
        "fixed top-0 right-0 z-30 h-16 bg-navbar border-b border-navbar-border",
        "flex items-center justify-between px-6 transition-all duration-300",
        sidebarCollapsed ? "left-[68px]" : "left-[240px]"
      )}
    >
      {/* Left: Current School */}
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-secondary">
          <Building2 className="w-4 h-4 text-muted-foreground" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-medium text-foreground">
            Ashna School
          </span>
          <span className="text-xs text-muted-foreground">
            AI-Enabled Institution
          </span>
        </div>
      </div>

      {/* Right: User Info */}
      <div className="flex items-center gap-4">
        <Badge
          variant="secondary"
          className="bg-accent text-accent-foreground font-medium"
        >
          Admin
        </Badge>
        <Avatar className="h-8 w-8 border border-border">
          <AvatarFallback className="bg-primary text-primary-foreground text-xs font-medium">
            JD
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
