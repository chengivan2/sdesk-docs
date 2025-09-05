import React from "react";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";
import {
  BookOpen,
  Ticket,
  Users,
  Settings,
  Code,
  BarChart3,
  Zap,
  ChevronRight,
  Home,
} from "lucide-react";

interface DocsSidebarProps {
  currentPage: string;
  onNavigate: (pageId: string) => void;
}

interface NavItem {
  id: string;
  title: string;
  icon?: React.ComponentType<{ className?: string }>;
  badge?: string;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

const navigationStructure: NavSection[] = [
  {
    title: "Getting Started",
    items: [
      { id: "getting-started", title: "Introduction", icon: Home },
      { id: "creating-tickets", title: "Creating Tickets", icon: Ticket },
      { id: "ticket-workflows", title: "Ticket Workflows", icon: Settings },
    ],
  },
  {
    title: "Administration",
    items: [
      { id: "user-management", title: "User Management", icon: Users },
      { id: "analytics", title: "Analytics & Reporting", icon: BarChart3 },
      { id: "integrations", title: "Integrations", icon: Zap },
    ],
  },
  {
    title: "Developer",
    items: [
      { id: "api-reference", title: "API Reference", icon: Code },
      { id: "webhooks", title: "Webhooks", icon: Settings, badge: "New" },
    ],
  },
];

export function DocsSidebar({ currentPage, onNavigate }: DocsSidebarProps) {
  return (
    <div className="w-full h-full border-r bg-sidebar text-sidebar-foreground flex flex-col">
      <div className="p-6 border-b border-sidebar-border flex-shrink-0">
        <div className="flex items-center flex-column gap-3">
          <div className="flex items-center justify-center">
            <img
              src="/logos/safaridesk-logo-green.png"
              alt="SafariDesk Logo"
              width={100}
              height={100}
            />{" "}
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1 px-3 py-4">
        <div className="space-y-6">
          {navigationStructure.map((section, sectionIndex) => (
            <div key={section.title}>
              <h3 className="px-3 mb-2 text-xs uppercase tracking-wide text-sidebar-foreground/70 font-medium">
                {section.title}
              </h3>
              <div className="space-y-1">
                {section.items.map((item) => {
                  const isActive = currentPage === item.id;
                  const Icon = item.icon;

                  return (
                    <Button
                      key={item.id}
                      variant={isActive ? "secondary" : "ghost"}
                      size="sm"
                      className={`w-full justify-start h-8 px-3 ${
                        isActive
                          ? "bg-sidebar-accent text-sidebar-accent-foreground"
                          : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                      }`}
                      onClick={() => onNavigate(item.id)}
                    >
                      <div className="flex items-center gap-2 flex-1">
                        {Icon && <Icon className="w-4 h-4" />}
                        <span className="text-sm">{item.title}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {item.badge && (
                          <Badge
                            variant="secondary"
                            className="text-xs px-1.5 py-0"
                          >
                            {item.badge}
                          </Badge>
                        )}
                        {isActive && <ChevronRight className="w-3 h-3" />}
                      </div>
                    </Button>
                  );
                })}
              </div>
              {sectionIndex < navigationStructure.length - 1 && (
                <Separator className="mt-4 bg-sidebar-border" />
              )}
            </div>
          ))}
        </div>
      </ScrollArea>

      <div className="p-4 border-t border-sidebar-border flex-shrink-0">
        <div className="rounded-lg bg-sidebar-accent p-3">
          <h4 className="text-sm font-medium text-sidebar-accent-foreground mb-1">
            Need Help?
          </h4>
          <p className="text-xs text-sidebar-accent-foreground/70 mb-2">
            Contact our support team for assistance.
          </p>
          <Button variant="outline" size="sm" className="w-full text-xs">
            Contact Support
          </Button>
        </div>
      </div>
    </div>
  );
}
