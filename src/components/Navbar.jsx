
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, Sun, Moon, Download } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];

const NAVBAR_OFFSET = 110;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const updateActiveSection = () => {
      const activationPoint = NAVBAR_OFFSET + 20;
      let currentSection = "home";

      for (const item of navItems) {
        const section = document.getElementById(item.id);

        if (!section) continue;

        const { top, bottom } = section.getBoundingClientRect();

        if (top <= activationPoint && bottom > activationPoint) {
          currentSection = item.id;
          break;
        }

        if (top <= activationPoint) {
          currentSection = item.id;
        }
      }

      const atPageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5;

      if (atPageBottom) currentSection = "contact";

      setActiveSection(currentSection);
    };

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateActiveSection();
          ticking = false;
        });

        ticking = true;
      }
    };

    updateActiveSection();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const handleNavigation = (id) => {
    setMenuOpen(false);

    const section = document.getElementById(id);

    if (!section) return;

    setActiveSection(id);

    const destination =
      section.getBoundingClientRect().top +
      window.scrollY -
      NAVBAR_OFFSET;

    window.scrollTo({
      top: Math.max(0, destination),
      behavior: "smooth",
    });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav className="theme-navbar theme-border mx-auto flex max-w-7xl items-center justify-between rounded-2xl border px-5 py-3 shadow-lg sm:px-7">

        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNavigation("home")}
          className="group flex items-center gap-2"
          aria-label="Ekta - Home"
        >
          <span className="text-2xl font-bold text-[var(--accent)] transition-transform duration-300 group-hover:rotate-12">
            {"</>"}
          </span>

          <span className="font-display text-xl font-bold theme-text">
            Ekta<span className="text-[var(--accent)]">.</span>
          </span>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-5 lg:flex xl:gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigation(item.id)}
              aria-current={
                activeSection === item.id ? "location" : undefined
              }
              className={`relative py-2 text-sm font-medium transition-colors duration-300 ${
                activeSection === item.id
                  ? "theme-accent"
                  : "theme-muted hover:theme-text"
              }`}
            >
              {item.label}

              <motion.span
                initial={false}
                animate={{
                  scaleX: activeSection === item.id ? 1 : 0,
                  opacity: activeSection === item.id ? 1 : 0,
                }}
                transition={{ duration: 0.25 }}
                className="absolute -bottom-1 left-0 h-0.5 w-full origin-left rounded-full bg-[var(--accent)]"
              />
            </button>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="theme-card theme-border theme-text flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:theme-accent"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
          >
            <Download size={16} />
            Resume
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="theme-card theme-border theme-text flex h-10 w-10 items-center justify-center rounded-full border transition hover:border-[var(--accent)] hover:theme-accent"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="theme-card theme-border theme-text flex h-10 w-10 items-center justify-center rounded-lg border transition hover:border-[var(--accent)] hover:theme-accent"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="theme-navbar theme-border mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border p-4 shadow-xl lg:hidden"
          >
            <div className="flex flex-col">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigation(item.id)}
                  className={`rounded-lg px-4 py-3 text-left text-sm font-medium transition-all duration-200 ${
                    activeSection === item.id
                      ? "bg-[var(--accent-soft)] theme-accent"
                      : "theme-muted hover:bg-[var(--accent-soft)] theme-text"
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <a
                href="/resume.pdf"
                download
                onClick={() => setMenuOpen(false)}
                className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              >
                <Download size={16} />
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
