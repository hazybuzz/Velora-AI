import { NavLink } from "react-router";
import {
  LayoutDashboard,
  Sparkles,
  History,
  BarChart3,
  Settings,
  Zap,
  X,
} from "lucide-react";
import { cn } from "./ui/utils";
import { useLanguage } from "../contexts/LanguageContext";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { t } = useLanguage();

  const navItems = [
    { to: "/dashboard", label: t("sidebar.dashboard"), icon: LayoutDashboard },
    { to: "/generator", label: t("sidebar.generator"), icon: Sparkles },
    { to: "/history", label: t("sidebar.history"), icon: History },
    { to: "/analytics", label: t("sidebar.analytics"), icon: BarChart3 },
    { to: "/settings", label: t("sidebar.settings"), icon: Settings },
  ];

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-64 flex-col border-r border-border bg-card lg:flex">
        <div className="flex h-16 items-center gap-2 border-b border-border px-6">
          <div className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-blue-500">
            <Zap className="size-5 text-white" />
          </div>
          <span className="text-lg font-semibold">{t("sidebar.title")}</span>
        </div>

        <nav className="flex-1 space-y-1 p-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm transition-all duration-200",
                  isActive
                    ? "bg-accent text-accent-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                )
              }
            >
              <item.icon className="size-5" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-border p-4">
          <div className="rounded-lg bg-gradient-to-br from-purple-500/10 to-blue-500/10 p-4">
            <div className="mb-2 flex items-center gap-2">
              <Zap className="size-4 text-purple-400" />
              <span className="text-sm font-medium">{t("sidebar.upgrade.title")}</span>
            </div>
            <p className="mb-3 text-xs text-muted-foreground">
              {t("sidebar.upgrade.description")}
            </p>
            <button className="w-full rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 px-3 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90">
              {t("sidebar.upgrade.button")}
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border bg-card transition-transform duration-300 lg:hidden",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-border px-6">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-blue-500">
              <Zap className="size-5 text-white" />
            </div>
            <span className="text-lg font-semibold">{t("sidebar.title")}</span>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 hover:bg-accent"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 p-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm transition-all duration-200",
                  isActive
                    ? "bg-accent text-accent-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                )
              }
            >
              <item.icon className="size-5" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-border p-4">
          <div className="rounded-lg bg-gradient-to-br from-purple-500/10 to-blue-500/10 p-4">
            <div className="mb-2 flex items-center gap-2">
              <Zap className="size-4 text-purple-400" />
              <span className="text-sm font-medium">{t("sidebar.upgrade.title")}</span>
            </div>
            <p className="mb-3 text-xs text-muted-foreground">
              {t("sidebar.upgrade.description")}
            </p>
            <button className="w-full rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 px-3 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90">
              {t("sidebar.upgrade.button")}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
