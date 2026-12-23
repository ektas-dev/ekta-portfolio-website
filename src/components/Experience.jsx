
import { motion } from "motion/react";
import { BriefcaseBusiness, GraduationCap } from "lucide-react";



const experience = [
  {
    role: "Full-Stack Developer",
    organization: "Independent Development · Taskly",
    period: "APR 2026 — PRESENT",
    description:
      "Building Taskly, a full-stack task management application using React.js, Java, Spring Boot and PostgreSQL, with REST APIs, JWT authentication and role-based access control.",
  },
  {
    role: "Career Development & Technical Upskilling",
    organization: "Professional Development",
    period: "2022 — 2026",
    description:
      "Pursued an MBA through distance education while preparing for competitive examinations. Continued technical upskilling and hands-on project development to transition back into the software industry.",
  },
  {
    role: "Software Analyst",
    organization: "Capgemini · Digital Manufacturing – Automotive",
    period: "OCT 2020 — APR 2022",
    description:
      "Developed and enhanced enterprise application features using Java and SeedStack, including product-line display enhancements across two screens. Co-developed a Spring Batch job for historical order-data purging, contributing to the manager layer, SQL queries and backend test cases. Implemented interactive UI functionality using JavaScript, JSP, HTML and CSS, and performed unit testing with Mockito and JMockit while resolving defects and coordinating with QA teams and clients.",
  },
];



const education = [
  {
    degree: "Master of Business Administration (MBA)",
    institution: "Indira Gandhi National Open University (IGNOU)",
    performance: "Academic Average: 4.09 / 5.00",
    period: "2023 — PRESENT",
    note: "Project result awaited",
  },
  {
    degree: "Bachelor of Science (Information Technology)",
    institution: "Jai Hind College, Mumbai",
    performance: "CGPA: 9.55 / 10",
    period: "2017 — 2020",
  },
];

function ExperienceItem({ item, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ x: 5 }}
      className="group relative border-l-2 border-[var(--accent)]/20 py-2 pl-5 transition-colors duration-300 hover:border-[var(--accent)] sm:pl-7"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <h3 className="text-lg font-semibold theme-text transition-colors duration-300 group-hover:text-[var(--accent)] sm:text-xl">
          {item.role}
        </h3>

        <span className="shrink-0 text-[11px] font-semibold tracking-wider theme-accent">
          {item.period}
        </span>
      </div>

      <p className="mt-1 text-sm font-medium theme-muted">
        {item.organization}
      </p>

      <p className="mt-2 max-w-3xl text-sm leading-7 theme-muted">
        {item.description}
      </p>
    </motion.article>
  );
}

function EducationItem({ item, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ x: 4 }}
      className="group flex flex-col gap-3 border-b theme-border py-6 first:pt-0 last:border-b-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-8"
    >
      <div className="flex min-w-0 gap-4">
        <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] theme-accent transition-colors duration-300 group-hover:bg-[var(--accent)] group-hover:text-white">
          <GraduationCap size={21} />
        </div>

        <div className="min-w-0">
          <h4 className="text-base font-semibold leading-snug theme-text transition-colors duration-300 group-hover:text-[var(--accent)] sm:text-lg">
            {item.degree}
          </h4>

          <p className="mt-1 text-sm theme-muted">
            {item.institution}
          </p>

          <p className="mt-3 text-sm font-semibold theme-text">
            {item.performance}
          </p>

          {item.note && (
            <p className="mt-1 text-xs theme-subtle">
              {item.note}
            </p>
          )}
        </div>
      </div>

      <span className="shrink-0 pl-14 text-xs font-semibold tracking-wider theme-accent sm:pl-0 sm:pt-2">
        {item.period}
      </span>
    </motion.article>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="theme-bg scroll-mt-28 px-5 py-20 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-12"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] theme-accent">
            My Journey
          </p>

          <h2 className="text-3xl font-bold tracking-tight theme-text sm:text-4xl">
            Experience{" "}
            <span className="theme-accent">&</span> Education
          </h2>
        </motion.div>

        <div>
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] theme-accent">
              <BriefcaseBusiness size={19} />
            </div>

            <h3 className="text-xl font-semibold theme-text">
              Experience
            </h3>
          </div>

          <div className="space-y-8">
            {experience.map((item, index) => (
              <ExperienceItem
                key={item.role}
                item={item}
                index={index}
              />
            ))}
          </div>
        </div>

        <div className="mt-16 border-t theme-border pt-10">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] theme-accent">
              <GraduationCap size={21} />
            </div>

            <h3 className="text-xl font-semibold theme-text">
              Education
            </h3>
          </div>

          <div>
            {education.map((item, index) => (
              <EducationItem
                key={item.degree}
                item={item}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
