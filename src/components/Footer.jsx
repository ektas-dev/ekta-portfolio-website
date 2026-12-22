
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="theme-section theme-border border-t px-6 py-7">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">

        <p className="text-sm theme-muted">
          © {new Date().getFullYear()} Ekta. All rights reserved.
        </p>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/ektas-dev"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="theme-muted transition-all duration-300 hover:-translate-y-1 hover:theme-accent"
          >
            <FaGithub size={21} />
          </a>

          <a
            href="https://www.linkedin.com/in/ekta-s-72b880236/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="theme-muted transition-all duration-300 hover:-translate-y-1 hover:theme-accent"
          >
            <FaLinkedinIn size={20} />
          </a>

          <a
            href="mailto:ektasollet12@gmail.com"
            aria-label="Email"
            className="theme-muted transition-all duration-300 hover:-translate-y-1 hover:theme-accent"
          >
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
