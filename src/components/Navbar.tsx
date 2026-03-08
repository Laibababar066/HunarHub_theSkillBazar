import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Zap, Menu, X, Moon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Browse Tasks", path: "/browse" },
  { label: "Notes Market", path: "/notes" },
  { label: "Find Tutor", path: "/browse?category=Tutoring" },
  { label: "How it Works", path: "/#how-it-works" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const location = useLocation();

  const toggleDark = () => {
    setDark(!dark);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <nav className="sticky top-0 z-50 border-b-2 border-foreground bg-background/95 backdrop-blur grain-overlay">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-1.5 font-heading text-2xl font-extrabold tracking-tight">
          <Zap className="h-6 w-6 text-primary" />
          HunarHub
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.path}
              to={l.path}
              className={`font-body text-sm font-semibold uppercase tracking-wide transition-colors hover:text-primary ${
                location.pathname === l.path ? "text-primary" : "text-foreground"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <button onClick={toggleDark} className="rounded-md p-2 transition-colors hover:bg-muted" aria-label="Toggle dark mode">
            {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <Link
            to="/dashboard"
            className="font-body text-sm font-semibold uppercase tracking-wide transition-colors hover:text-primary"
          >
            Dashboard
          </Link>
          <Link
            to="/post-task"
            className="rounded-md border-2 border-foreground bg-primary px-5 py-2 font-heading text-sm font-bold uppercase tracking-wide text-primary-foreground transition-transform hover:scale-105"
          >
            JOIN FREE
          </Link>
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-2 md:hidden">
          <button onClick={toggleDark} className="rounded-md p-2 hover:bg-muted" aria-label="Toggle dark mode">
            {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <button onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t-2 border-foreground bg-background md:hidden"
          >
            <div className="flex flex-col gap-3 p-4">
              {navLinks.map((l) => (
                <Link
                  key={l.path}
                  to={l.path}
                  onClick={() => setMobileOpen(false)}
                  className={`font-body text-sm font-semibold uppercase tracking-wide ${
                    location.pathname === l.path ? "text-primary" : "text-foreground"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
              <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="font-body text-sm font-semibold uppercase tracking-wide">
                Dashboard
              </Link>
              <Link
                to="/post-task"
                onClick={() => setMobileOpen(false)}
                className="rounded-md border-2 border-foreground bg-primary px-5 py-2 text-center font-heading text-sm font-bold uppercase text-primary-foreground"
              >
                JOIN FREE
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
