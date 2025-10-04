"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Users,
  ArrowLeft,
  Settings,
  LogOut,
  ChevronLeft,
  Menu,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

export default function AdminSidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    {
      title: "Dashboard",
      href: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Manage Prompts",
      href: "/admin/prompts",
      icon: FileText,
    },
    {
      title: "Manage Users",
      href: "/admin/users",
      icon: Users,
    },
    {
      title: "Settings",
      href: "/admin/settings",
      icon: Settings,
    },
  ];

  return (
    <aside
      className={cn(
        "relative h-screen bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800",
        "transition-all duration-300 ease-in-out",
        isCollapsed ? "w-20" : "w-64"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-gray-800">
        <h2
          className={cn(
            "font-bold text-xl text-gray-900 dark:text-white transition-all",
            isCollapsed && "opacity-0 w-0"
          )}
        >
          Admin Panel
        </h2>
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label="Toggle sidebar"
        >
          {isCollapsed ? (
            <Menu className="h-5 w-5 text-gray-600 dark:text-gray-400" />
          ) : (
            <ChevronLeft className="h-5 w-5 text-gray-600 dark:text-gray-400" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col h-[calc(100%-4rem)]">
        <div className="flex-1 px-3 py-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg",
                  "transition-all duration-200",
                  "group relative",
                  isActive
                    ? "bg-primary text-white shadow-md"
                    : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300"
                )}
              >
                <Icon
                  className={cn(
                    "h-5 w-5 flex-shrink-0",
                    isActive
                      ? "text-white"
                      : "text-gray-500 dark:text-gray-400",
                    !isActive && "group-hover:text-primary"
                  )}
                />
                <span
                  className={cn(
                    "font-medium transition-all",
                    isCollapsed && "opacity-0 w-0 overflow-hidden"
                  )}
                >
                  {item.title}
                </span>

                {/* Active indicator */}
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full -ml-3" />
                )}

                {/* Tooltip for collapsed state */}
                {isCollapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-sm rounded-md opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50">
                    {item.title}
                  </div>
                )}
              </Link>
            );
          })}
        </div>

        {/* Bottom section */}
        <div className="p-3 border-t border-gray-200 dark:border-gray-800 space-y-1">
          <Link
            href="/"
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg",
              "hover:bg-gray-100 dark:hover:bg-gray-800",
              "text-gray-700 dark:text-gray-300 transition-all duration-200"
            )}
          >
            <ArrowLeft className="h-5 w-5 text-gray-500 dark:text-gray-400" />
            <span
              className={cn(
                "font-medium",
                isCollapsed && "opacity-0 w-0 overflow-hidden"
              )}
            >
              Back to Site
            </span>
          </Link>

          <button
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg w-full",
              "hover:bg-red-50 dark:hover:bg-red-900/20",
              "text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400",
              "transition-all duration-200"
            )}
          >
            <LogOut className="h-5 w-5 text-gray-500 dark:text-gray-400" />
            <span
              className={cn(
                "font-medium text-left",
                isCollapsed && "opacity-0 w-0 overflow-hidden"
              )}
            >
              Logout
            </span>
          </button>
        </div>
      </nav>
    </aside>
  );
}
