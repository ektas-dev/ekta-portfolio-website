
import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Mail,
  Send,
  Sparkles,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const EMAIL = "ektasollet12@gmail.com";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/ektas-dev",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/ekta-s-72b880236/",
    icon: FaLinkedin,
  },
];

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(form.subject);
    const body = encodeURIComponent(
      `Hello Ekta,\n\n${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`
    );

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  const inputClasses =
    "w-full rounded-xl border theme-border bg-[var(--bg-secondary)] px-4 py-3 text-sm theme-text outline-none transition-all duration-200 placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]";

  return (
    <section
      id="contact"
      className="theme-bg scroll-mt-28 px-5 py-20 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] theme-accent">
            Get in Touch
          </p>

          <h2 className="text-3xl font-bold tracking-tight theme-text sm:text-4xl lg:text-5xl">
            Let's start a{" "}
            <span className="theme-accent">conversation.</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 theme-muted sm:text-base">
            Have an opportunity, a project idea, or simply want to connect?
            I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Contact information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="theme-card relative flex flex-col justify-between overflow-hidden rounded-2xl bg-[var(--bg-secondary)] p-7 sm:p-9"
          >
            <div className="pointer-events-none absolute -left-20 top-20 h-64 w-64 rounded-full bg-[var(--accent)]/10 blur-3xl" />
            <div className="pointer-events-none absolute -right-20 bottom-0 h-56 w-56 rounded-full bg-pink-300/15 blur-3xl" />

            <div className="relative z-10">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border theme-border bg-[var(--accent-soft)] px-3 py-2 text-xs font-semibold theme-accent">
                <Sparkles size={14} />
                Open to opportunities
              </div>

              <h3 className="max-w-sm text-2xl font-semibold leading-snug theme-text sm:text-3xl">
                Have something in mind?
                <span className="mt-1 block theme-accent">
                  Let's connect!
                </span>
              </h3>

              <p className="mt-4 max-w-sm text-sm leading-7 theme-muted">
                I'm interested in junior Java developer and full-stack
                opportunities, as well as meaningful collaborations.
              </p>
            </div>

            <motion.div
              whileHover={{ y: -5, rotate: 1 }}
              transition={{ type: "spring", stiffness: 180, damping: 14 }}
              className="relative z-10 mx-auto my-8 flex w-full max-w-[280px] items-center justify-center"
            >
              <img
                src="/images/ekta-avatar.jpeg"
                alt="Developer illustration"
                className="h-60 w-full object-contain drop-shadow-[0_15px_30px_rgba(140,105,166,0.18)]"
              />
            </motion.div>

            <div className="relative z-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest theme-subtle">
                Reach me directly
              </p>

              <a
                href={`mailto:${EMAIL}`}
                className="group inline-flex max-w-full items-center gap-2 text-sm font-medium theme-text transition-colors hover:text-[var(--accent)]"
              >
                <Mail size={17} className="shrink-0 theme-accent" />
                <span className="break-all">{EMAIL}</span>
                <ArrowUpRight
                  size={15}
                  className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>

              <div className="mt-5 flex items-center gap-3">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border theme-border theme-card theme-text transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="theme-card rounded-2xl p-7 sm:p-9"
          >
            <div className="mb-8">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] theme-accent">
                Say Hello
              </p>

              <h3 className="text-xl font-semibold theme-text sm:text-2xl">
                Send me a message
              </h3>

              <p className="mt-2 text-sm theme-muted">
                Fill in the details below and let's talk.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-medium theme-text"
                  >
                    Your Name
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    autoComplete="name"
                    required
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium theme-text"
                  >
                    Email Address
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className={inputClasses}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-medium theme-text"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What would you like to discuss?"
                  required
                  className={inputClasses}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium theme-text"
                >
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows={5}
                  required
                  className={`${inputClasses} resize-none`}
                />
              </div>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-hover)] sm:w-auto"
              >
                Send Message
                <Send size={16} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
