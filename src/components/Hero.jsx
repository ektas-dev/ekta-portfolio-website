
import { motion } from "motion/react";
import { ArrowRight, Download, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/ektas-dev",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ekta-s-72b880236/",
    icon: FaLinkedin,
  },
  {
    label: "Email",
    href: "mailto:ektasollet12@gmail.com",
    icon: Mail,
  },
];

const technologies = ["Java", "Spring Boot", "React", "PostgreSQL"];

export default function Hero() {
  return (
    <section className="theme-bg relative flex min-h-[760px] items-center overflow-hidden px-6 pb-20 pt-32 sm:px-10 lg:min-h-screen lg:px-16">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#d9c5e8]/35 blur-[130px]" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-[#eed4dc]/40 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-72 w-72 rounded-full bg-[#e6dced]/30 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-10">

        {/* LEFT: INTRODUCTION */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
          className="order-1 text-center lg:text-left"
        >
          {/* Role badge */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#c9b4d8] bg-[#eee5f3] px-4 py-2 text-sm font-medium text-[#76558d]"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#8c69a6]" />
            Java Full-Stack Developer
          </motion.div>

          {/* Main heading */}
          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 25 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.7 },
              },
            }}
            className="font-display text-4xl font-bold leading-tight tracking-tight theme-text sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            Hi, I'm
            <span className="block bg-gradient-to-r from-[#76518f] via-[#a17bb8] to-[#c18ba8] bg-clip-text text-transparent">
              Ekta Sollet
            </span>
          </motion.h1>

          <motion.h2
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            className="mt-5 font-display text-xl font-semibold theme-text sm:text-2xl"
          >
            I build web applications.
          </motion.h2>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            className="mx-auto mt-6 max-w-xl text-base leading-8 theme-muted lg:mx-0"
          >
            I develop full-stack applications using Java, Spring Boot and React,
            combining backend functionality with clean, user-friendly
            interfaces.
          </motion.p>

          {/* TECHNOLOGY LABELS */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: { opacity: 1, y: 0 },
            }}
            className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start"
          >
            {technologies.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-[#d9c9e2] bg-[#f0e9f4] px-3 py-1.5 text-xs font-medium text-[#76558d] transition-all duration-300 hover:-translate-y-1 hover:border-[#a98abb] hover:bg-[#e9def0]"
              >
                {skill}
              </span>
            ))}
          </motion.div>

          {/* ACTION BUTTONS */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: { opacity: 1, y: 0 },
            }}
            className="mt-9 flex flex-wrap justify-center gap-4 lg:justify-start"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-[#8c69a6] px-6 py-3.5 font-semibold text-white shadow-lg shadow-[#8c69a6]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#75518f] hover:shadow-xl"
            >
              View Projects
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full border border-[#d7c9df] bg-[#fffdfa]/80 px-6 py-3.5 font-semibold text-[#76558d] transition-all duration-300 hover:-translate-y-1 hover:border-[#a98abb] hover:bg-[#eee5f3]"
            >
              <Download size={17} />
              Download CV
            </a>
          </motion.div>

          {/* SOCIAL LINKS */}
          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1 },
            }}
            className="mt-10 flex items-center justify-center gap-5 lg:justify-start"
          >
            <span className="text-xs font-semibold uppercase tracking-widest theme-subtle">
              Connect
            </span>

            {socialLinks.map((social) => {
              const Icon = social.icon;
              const isEmail = social.label === "Email";

              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={isEmail ? undefined : "_blank"}
                  rel={isEmail ? undefined : "noopener noreferrer"}
                  aria-label={social.label}
                  whileHover={{ y: -4, scale: 1.12 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-xl theme-muted transition-colors hover:theme-accent"
                >
                  <Icon />
                </motion.a>
              );
            })}
          </motion.div>
        </motion.div>

        {/* RIGHT: CHARACTER ILLUSTRATION */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
          className="relative order-2 mx-auto flex w-full max-w-md items-center justify-center lg:max-w-none"
        >
          <div className="absolute h-[75%] w-[75%] rounded-full bg-[#d8c0e8]/50 blur-[80px]" />

          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative z-10 w-full"
          >
            <img
              src="/images/ekta-avatar.jpeg"
              alt="Illustration of Ekta working on a laptop"
              className="mx-auto max-h-[540px] w-full object-contain drop-shadow-[0_20px_35px_rgba(120,85,145,0.13)]"
              loading="eager"
              fetchPriority="high"
            />
          </motion.div>

          {/* Floating technology labels */}
          <motion.div
            animate={{ y: [0, -8, 0], rotate: [0, 3, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute right-0 top-12 z-20 rounded-xl border border-[#d9c5e8] bg-[#fffdfa]/95 px-4 py-2 text-sm font-semibold text-[#76558d] shadow-lg backdrop-blur-md"
          >
            {"</>"} Java
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0], rotate: [0, -3, 0] }}
            transition={{ duration: 4.5, repeat: Infinity }}
            className="absolute bottom-16 left-0 z-20 rounded-xl border border-[#e5cbd8] bg-[#fffdfa]/95 px-4 py-2 text-sm font-semibold text-[#94647f] shadow-lg backdrop-blur-md"
          >
            React ✦
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
