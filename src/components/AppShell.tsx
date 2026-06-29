import { Link, useLocation } from "@tanstack/react-router";
import { Home, Sparkles, BookHeart, User } from "lucide-react";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

const items = [
  { to: "/feed", label: "Feed", icon: Home },
  { to: "/vocabulary", label: "Words", icon: BookHeart },
  { to: "/ai", label: "AI", icon: Sparkles },
  { to: "/profile", label: "You", icon: User },
] as const;

export function AppShell({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-background text-foreground">
        {children}
        <BottomNav />
      </div>
    </div>
  );
}

function BottomNav() {
  const { pathname } = useLocation();
  return (
    <nav className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2">
      <div className="glass flex items-center gap-1 rounded-full px-2 py-2 shadow-float">
        {items.map(({ to, label, icon: Icon }) => {
          const active = pathname.startsWith(to);
          return (
            <Link
              key={to}
              to={to}
              className="relative flex min-w-[64px] flex-col items-center gap-0.5 rounded-full px-3 py-1.5 text-[11px] font-medium"
            >
              {active && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className={`relative z-10 ${active ? "text-primary-foreground" : "text-foreground/70"}`}>
                <Icon size={20} strokeWidth={2.2} />
              </span>
              <span className={`relative z-10 ${active ? "text-primary-foreground" : "text-foreground/70"}`}>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
