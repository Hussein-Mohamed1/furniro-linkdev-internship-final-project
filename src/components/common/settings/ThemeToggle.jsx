import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

function applyTheme(isDark) {
  const root = document.documentElement;
  if (isDark) {
    root.setAttribute("data-theme", "dark");
    root.classList.add("dark");
  } else {
    root.removeAttribute("data-theme");
    root.classList.remove("dark");
  }
}

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    applyTheme(isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  return (
    <section className="flex flex-col gap-3.5">
      <span className="border-b pb-1.5 text-sm font-bold tracking-[1px] text-text-secondary uppercase">
        Theme
      </span>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-text-dark">
          {isDark ? "Dark Mode" : "Light Mode"}
        </span>

        <button
          id="theme-toggle-btn"
          onClick={() => setIsDark((prev) => !prev)}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          aria-pressed={isDark}
          className={`relative flex h-7 w-14 cursor-pointer items-center rounded-full border-none px-1 transition-all duration-300 ${
            isDark
              ? "bg-[#3b3f6e] shadow-[0_2px_10px_rgba(100,112,200,0.5)]"
              : "bg-[#f0a500] shadow-[0_2px_8px_rgba(246,197,77,0.45)]"
          }`}
        >
          <span
            className={`flex size-5 items-center justify-center rounded-full shadow-sm transition-all duration-300 ${
              isDark
                ? "translate-x-7 bg-[#e8ecff] text-[#5b6ad0]"
                : "translate-x-0 bg-white text-[#f0a500]"
            }`}
          >
            {isDark ? (
              <Moon size={13} strokeWidth={2.5} />
            ) : (
              <Sun size={13} strokeWidth={2.5} />
            )}
          </span>
        </button>
      </div>
    </section>
  );
}
