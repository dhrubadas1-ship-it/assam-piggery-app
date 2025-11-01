"use client";

import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PiggyBank, Stethoscope, LineChart, ShoppingBag, CalendarDays, Users, Settings } from "lucide-react";

interface SidebarNavProps extends React.HTMLAttributes<HTMLElement> {
  items: {
    href: string;
    title: string;
    icon: React.ElementType;
  }[];
}

export function SidebarNav({ className, items, ...props }: SidebarNavProps) {
  const location = useLocation();

  return (
    <ScrollArea className={cn("h-full", className)} {...props}>
      <nav className="flex flex-col space-y-1 p-4">
        {items.map((item) => (
          <Button
            key={item.href}
            asChild
            variant="ghost"
            className={cn(
              "justify-start",
              location.pathname === item.href
                ? "bg-muted hover:bg-muted"
                : "hover:bg-transparent hover:underline",
            )}
          >
            <Link to={item.href}>
              <item.icon className="mr-2 h-4 w-4" />
              {item.title}
            </Link>
          </Button>
        ))}
      </nav>
    </ScrollArea>
  );
}