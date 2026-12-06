"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { Download, Moon, Sun, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { id: "home", name: "Home" },
  { id: "about-me", name: "About" },
  { id: "projects", name: "Projects" },
  { id: "design-work", name: "Design Work" },
  { id: "experience", name: "Experience" },
  { id: "skills", name: "Skills" },
  { id: "education", name: "Education" },
  { id: "contact", name: "Contact" },
];

export default function Header() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState("dark");
  const pathname = usePathname();
  const router = useRouter();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 30, restDelta: 0.001 });

  // Initialize theme from storage (defaulting to dark to match Figma)
  useEffect(() => {
    const syncTheme = () => {
      const savedTheme = localStorage.getItem("theme");
      const initialTheme = savedTheme === "light" ? "light" : "dark";
      setTheme(initialTheme);
      if (initialTheme === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    };

    syncTheme();
    window.addEventListener("theme-change", syncTheme);
    return () => window.removeEventListener("theme-change", syncTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);

    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    window.dispatchEvent(new Event("theme-change"));
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // IntersectionObserver for scroll spy (only on homepage)
  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }

    const elements = NAV_LINKS.map((link) => document.getElementById(link.id));

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -50% 0px",
      threshold: 0,
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    elements.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      elements.forEach((el) => {
        if (el) observer.unobserve(el);
      });
    };
  }, [pathname]);

  const handleNav = (id: string) => {
    setMenuOpen(false);
    if (pathname !== "/") {
      router.push("/#" + id);
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#eaf4fc]/90 dark:bg-black/80 backdrop-blur-md border-b border-sky-100 dark:border-zinc-900 shadow-sm"
          : "bg-[#eaf4fc]/55 dark:bg-black/40 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 h-20 flex items-center justify-between">
        {/* Name wordmark */}
        <button
          type="button"
          aria-label="Avanthika K S, back to home"
          className="flex items-center gap-2.5 cursor-pointer group border-0 bg-transparent text-left"
          onClick={() => {
            if (pathname === "/") {
              window.scrollTo({ top: 0, behavior: "smooth" });
            } else {
              router.push("/");
            }
          }}
        >
          <div className="w-8 h-8 rounded-full bg-black dark:bg-white flex items-center justify-center flex-shrink-0 transition-colors">
            <span className="text-[10px] text-white dark:text-black font-black tracking-tighter uppercase">aks</span>
          </div>
          <span className="whitespace-nowrap font-extrabold text-sm sm:text-base text-black dark:text-white tracking-tight group-hover:opacity-85 transition-opacity">
            Avanthika K S
          </span>
        </button>

        {/* Center Navigation Links */}
        <nav aria-label="Main navigation" className="hidden xl:flex gap-1.5 items-center">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                aria-current={isActive ? "location" : undefined}
                className={`font-semibold text-xs tracking-wider uppercase transition-colors duration-200 cursor-pointer bg-transparent border-none px-4 py-2 rounded-full relative ${
                  isActive
                    ? "text-black dark:text-white"
                    : "text-zinc-500 dark:text-[#a1a1aa] hover:text-black dark:hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-zinc-200/80 dark:bg-[#18181b] border border-zinc-300/60 dark:border-zinc-800/80 -z-10"
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors border-none bg-transparent cursor-pointer"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Black/White Resume Button */}
          <a
            href="/resume"
            className="bg-black dark:bg-white hover:bg-zinc-900 dark:hover:bg-zinc-100 text-white dark:text-black font-bold text-xs tracking-wider uppercase px-3.5 sm:px-5 py-2.5 rounded-full flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm whitespace-nowrap"
          >
            <Download size={14} /> Resume
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="xl:hidden flex flex-col gap-1.5 justify-center items-center w-9 h-9 bg-transparent border-none cursor-pointer text-black dark:text-white"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 z-50 bg-[#eaf4fc] dark:bg-zinc-950 border-b border-sky-200 dark:border-zinc-800 xl:hidden overflow-hidden shadow-xl"
          >
            <div className="flex flex-col py-4 px-6 gap-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNav(link.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`font-semibold text-left text-xs uppercase tracking-wider py-3 px-4 rounded-full transition-all ${
                      isActive
                        ? "bg-zinc-100 dark:bg-zinc-900 text-black dark:text-white font-extrabold"
                        : "text-zinc-500 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 hover:text-black dark:hover:text-white"
                    } bg-transparent border-none cursor-pointer`}
                  >
                    {link.name}
                  </button>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      {/* Scroll progress indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-cyan-400 via-violet-400 to-amber-300 opacity-75"
      />
    </motion.header>
  );
}
