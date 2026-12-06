"use client";

import { useEffect, useState } from "react";
import { Sun } from "lucide-react";

export default function ThemeSwitch({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const sync = () => {
      const isDark = document.documentElement.classList.contains("dark");
      setTheme(isDark ? "dark" : "light");
    };
    sync();
    window.addEventListener("theme-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("theme-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // ignore storage errors
    }
    if (next === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    window.dispatchEvent(new Event("theme-change"));
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`group inline-flex min-h-[48px] items-center gap-3 bg-transparent border-0 p-0 cursor-pointer ${className}`}
    >
      <span className="hidden sm:inline-block text-xs font-medium tracking-wider uppercase text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-200 transition-colors">
        {isDark ? "Dark mode" : "Light mode"}
      </span>
      <span
        className={`relative block h-[36px] w-[68px] overflow-hidden rounded-[100px] border transition-all duration-300 ${
          isDark
            ? "bg-[#0f0f11] border-[rgba(232,210,165,0.6)] shadow-[0px_0px_0px_1px_rgba(0,0,0,0.4),0px_8px_26px_-10px_rgba(235,205,145,0.4)]"
            : "bg-sky-100 border-sky-300 shadow-sm"
        }`}
      >
        {isDark ? (
          <>
            <span
              aria-hidden="true"
              className="absolute left-[41px] top-[9px] size-[16px] opacity-95"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 4.8px 4.8px, rgba(138,140,147,1) 0, rgba(138,140,147,1) 1px, transparent 1.6px), radial-gradient(circle at 12px 7.2px, rgba(138,140,147,1) 0, rgba(138,140,147,1) 1.2px, transparent 1.8px), radial-gradient(circle at 6.4px 12.8px, rgba(138,140,147,1) 0, rgba(138,140,147,1) 0.9px, transparent 1.5px)",
              }}
            />
            <span
              aria-hidden="true"
              className="absolute left-[34px] top-[3px] flex size-[28px] items-center justify-center rounded-full rotate-[65.85deg] transition-transform duration-300"
              style={{
                background:
                  "radial-gradient(circle at 34% 30%, rgba(251,241,222,1) 0%, rgba(234,215,178,1) 21%, rgba(216,188,134,1) 42%, rgba(172,145,99,1) 71%, rgba(128,102,64,1) 100%)",
              }}
            />
            <span
              aria-hidden="true"
              className="absolute left-[13px] top-[12.5px] size-[9px] rounded-full bg-[rgba(233,233,230,0.28)]"
            />
          </>
        ) : (
          <span
            aria-hidden="true"
            className="absolute left-[4px] top-[3px] flex size-[28px] items-center justify-center rounded-full bg-amber-400 text-amber-950 shadow-sm transition-transform duration-300"
          >
            <Sun size={15} />
          </span>
        )}
      </span>
    </button>
  );
}
