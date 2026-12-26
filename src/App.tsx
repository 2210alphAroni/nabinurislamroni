import React, { useEffect, useState } from 'react';
import { Github, Linkedin, Mail, ArrowUpRight as ArrowUpRightIcon, ChevronDown as ChevronDownIcon } from 'lucide-react';
import {
  personalInfo,
  coreComputerSkills,
  skillCategories,
  experiences,
  educationList,
  projectsData,
  certificationsAndAchievements,
  referenceInfo,
  languages,
} from './data/portfolioData';
import type { Project } from './types';

/* ---------------------------------- icons --------------------------------- */

function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.89 1.22 3.09.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35ZM12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.82 9.82 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88a9.83 9.83 0 0 1 9.88 9.89c0 5.45-4.44 9.88-9.89 9.88Zm8.42-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.16-3.48-8.41Z" />
    </svg>
  );
}

/* --------------------------------- helpers -------------------------------- */

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

/** Main stack pills for the hero — every item is in his real skill/project data. */
const TECH_STACK: { name: string; mark: string; bg: string; fg: string }[] = [
  { name: 'Python', mark: 'Py', bg: '#3776ab', fg: '#ffd343' },
  { name: 'Django', mark: 'Dj', bg: '#0c4b33', fg: '#ffffff' },
  { name: 'JavaScript', mark: 'JS', bg: '#f7df1e', fg: '#161613' },
  { name: 'React', mark: 'Re', bg: '#20232a', fg: '#61dafb' },
  { name: 'Next.js', mark: 'N', bg: '#161613', fg: '#ffffff' },
  { name: 'PostgreSQL', mark: 'Pg', bg: '#336791', fg: '#ffffff' },
  { name: 'Docker', mark: 'Do', bg: '#2496ed', fg: '#ffffff' },
  { name: 'Git', mark: 'Git', bg: '#f05033', fg: '#ffffff' },
];

const SectionHeading: React.FC<{ children: React.ReactNode; id?: string }> = ({ children, id }) => {
  return (
    <h2 id={id} className="scroll-mt-28 text-[22px] font-bold tracking-tight text-ink">
      {children}
    </h2>
  );
}

const TagPill: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <span className="inline-flex items-center rounded-full bg-chip px-2.5 py-1 text-[11px] font-medium text-muted">
      {children}
    </span>
  );
}

/* --------------------------------- projects -------------------------------- */

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const primaryUrl = project.liveUrl ?? project.codeUrl;
  const hasBothLinks = Boolean(project.liveUrl && project.codeUrl);
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_1px_3px_rgba(22,22,19,0.05)]">
      <div className="relative aspect-[16/9] overflow-hidden bg-chip">
        {project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={`${project.title} screenshot`}
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div
            className={`flex h-full w-full flex-col items-center justify-center gap-1 bg-gradient-to-br ${project.imageBg} px-6 text-center`}
            aria-label={`${project.title} — private project, no public screenshot`}
          >
            <span className="text-2xl font-extrabold tracking-tight text-white">{project.title}</span>
            <span className="text-xs font-medium text-white/80">{project.tagline}</span>
          </div>
        )}
        <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-ink shadow-sm">
          {project.status}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <div>
          <h3 className="text-[15px] font-bold uppercase tracking-wide text-ink">{project.title}</h3>
          <p className="mt-0.5 text-[13px] font-medium text-faint">{project.tagline}</p>
        </div>
        <p className="text-sm leading-relaxed text-muted">{project.description}</p>

        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <TagPill key={tech}>{tech}</TagPill>
          ))}
        </div>

        <details className="project-details mt-1">
          <summary className="inline-flex items-center gap-1 text-[13px] font-semibold text-ink hover:underline">
            Details <ChevronDownIcon className="chev h-3.5 w-3.5" />
          </summary>
          <div className="mt-2.5 space-y-2.5 text-[13px] leading-relaxed text-muted">
            <p>{project.fullDescription}</p>
            <ul className="list-disc space-y-1 pl-4">
              {project.keyFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <p className="text-faint">
              Category: {project.category}
              {project.featured ? ' · Featured' : ''}
            </p>
          </div>
        </details>

        <div className="mt-auto flex items-center gap-4 pt-2">
          {primaryUrl ? (
            <a
              href={primaryUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm font-semibold text-ink hover:underline"
            >
              View Project <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="text-sm font-medium text-faint">Private project</span>
          )}
          {hasBothLinks && (
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-ink hover:underline"
            >
              Code <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

/* ----------------------------------- app ----------------------------------- */

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 640) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div id="home" className="min-h-screen bg-cream font-sans text-ink">
      {/* ------------------------------- nav ------------------------------- */}
      <header className="sticky top-0 z-40 border-b border-line/70 bg-cream/85 backdrop-blur">
        <div className="mx-auto flex max-w-[1120px] items-center gap-x-6 px-5 py-4 sm:px-8">
          <a href="#home" className="text-sm font-extrabold uppercase tracking-wide text-ink">
            Nabinur Islam Roni
          </a>
          <nav className="hidden flex-1 items-center justify-center gap-6 text-sm font-medium text-muted sm:flex">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href} className="hover:text-ink">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1.5 sm:ml-0">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full px-2 py-2 text-sm font-semibold text-ink hover:underline"
            >
              <Github className="h-[18px] w-[18px]" />
              <span className="hidden min-[420px]:inline">GitHub</span>
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-ink transition hover:bg-ink/5 sm:hidden"
            >
              <span
                className={`absolute h-[2px] w-5 rounded-full bg-current transition-all duration-300 ${
                  menuOpen ? 'rotate-45' : '-translate-y-[6px]'
                }`}
              />
              <span
                className={`absolute h-[2px] w-5 rounded-full bg-current transition-all duration-300 ${
                  menuOpen ? 'scale-x-0 opacity-0' : 'scale-x-100 opacity-100'
                }`}
              />
              <span
                className={`absolute h-[2px] w-5 rounded-full bg-current transition-all duration-300 ${
                  menuOpen ? '-rotate-45' : 'translate-y-[6px]'
                }`}
              />
            </button>
          </div>
        </div>
        {/* mobile menu panel */}
        <div
          className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-out sm:hidden ${
            menuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <nav className="border-t border-line/70 px-5 py-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-line/50 py-3.5 text-base font-medium text-ink last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1120px] px-5 sm:px-8">
        {/* ------------------------------- hero ------------------------------ */}
        <section className="grid items-center gap-10 pb-14 pt-12 sm:pt-16 lg:grid-cols-[1fr_300px] lg:gap-14">
          <div>
            <h1 className="text-[40px] font-extrabold leading-[1.08] tracking-tight text-ink sm:text-[54px]">
              Hey, I&rsquo;m Roni.
              <br />
              I build reliable software.
            </h1>
            <p className="mt-5 max-w-[540px] text-[15px] leading-relaxed text-muted sm:text-base">
              {personalInfo.title}. Detail-oriented professional with hands-on experience in software
              systems, database management, and server administration.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-black"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="inline-flex items-center rounded-lg border border-line bg-paper px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-ink/40"
              >
                Get in Touch
              </a>
            </div>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-center">
            <img
              src="/profile.jpg"
              alt={personalInfo.name}
              className="h-48 w-48 rounded-full border border-line object-cover object-top shadow-[0_2px_12px_rgba(22,22,19,0.08)] sm:h-56 sm:w-56"
            />
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-1.5 text-[13px] font-medium text-muted">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Open to opportunities
            </span>
          </div>
        </section>

        {/* ----------------------------- tech stack ----------------------------- */}
        <section className="pb-14">
          <SectionHeading>Tech stack</SectionHeading>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {TECH_STACK.map((tech) => (
              <span
                key={tech.name}
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-paper px-3 py-2 text-sm font-medium text-ink"
              >
                <span
                  className="inline-flex h-5 min-w-5 items-center justify-center rounded px-0.5 text-[10px] font-extrabold"
                  style={{ backgroundColor: tech.bg, color: tech.fg }}
                  aria-hidden="true"
                >
                  {tech.mark}
                </span>
                {tech.name}
              </span>
            ))}
          </div>
        </section>

        {/* ------------------------------ projects ----------------------------- */}
        <section className="pb-16">
          <div className="flex flex-wrap items-baseline gap-x-3">
            <SectionHeading id="projects">Featured projects</SectionHeading>
            <span className="text-sm text-faint">{projectsData.length} projects</span>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projectsData.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* ------------------------------- skills ------------------------------ */}
        <section className="border-t border-line pb-16 pt-12">
          <SectionHeading id="skills">Skills</SectionHeading>
          <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {skillCategories.map((category) => (
              <div key={category.title}>
                <h3 className="text-sm font-bold uppercase tracking-wide text-ink">{category.title}</h3>
                <ul className="mt-3.5 space-y-3.5">
                  {category.skills.map((skill) => (
                    <li key={skill.name}>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-medium text-ink">{skill.name}</span>
                        <span className="shrink-0 text-xs text-faint">
                          {skill.tag} · {skill.experience}
                        </span>
                      </div>
                      <div
                        className="mt-1.5 h-1 overflow-hidden rounded-full bg-chip"
                        role="img"
                        aria-label={`${skill.name} proficiency ${skill.level} percent`}
                      >
                        <div className="h-full rounded-full bg-ink" style={{ width: `${skill.level}%` }} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <h3 className="mt-12 text-sm font-bold uppercase tracking-wide text-ink">
            Computer operations &amp; systems
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {coreComputerSkills.map((skill) => (
              <div key={skill.category} className="rounded-2xl border border-line bg-paper p-4">
                <h4 className="text-sm font-semibold text-ink">{skill.category}</h4>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{skill.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* --------------------- education / certs / more ---------------------- */}
        <section className="border-t border-line pb-16 pt-12">
          <SectionHeading id="education">Education &amp; certifications</SectionHeading>
          <div className="mt-6 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wide text-ink">Education</h3>
              <ul className="mt-4 space-y-6">
                {educationList.map((edu) => (
                  <li key={edu.id}>
                    <p className="text-[15px] font-semibold text-ink">{edu.program}</p>
                    <p className="mt-0.5 text-sm text-muted">{edu.institute}</p>
                    <p className="mt-1 text-[13px] text-faint">
                      {edu.major} · {edu.result} · {edu.year}
                      {edu.location ? ` · ${edu.location}` : ''}
                    </p>
                    {edu.highlights && (
                      <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-[13px] leading-relaxed text-muted">
                        {edu.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wide text-ink">Certifications</h3>
              <ul className="mt-4 space-y-5">
                {certificationsAndAchievements.map((cert) => (
                  <li key={cert.id}>
                    <p className="text-[15px] font-semibold text-ink">{cert.title}</p>
                    <p className="mt-0.5 text-sm text-muted">
                      {cert.issuer} · {cert.date}
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted">{cert.details}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-10">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wide text-ink">Languages</h3>
                <ul className="mt-4 space-y-4">
                  {languages.map((lang) => (
                    <li key={lang.name}>
                      <p className="text-[15px] font-semibold text-ink">{lang.name}</p>
                      <p className="mt-0.5 text-sm text-muted">{lang.level}</p>
                      <p className="text-[13px] text-faint">{lang.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wide text-ink">Reference</h3>
                <p className="mt-4 text-[15px] font-semibold text-ink">{referenceInfo.name}</p>
                <p className="mt-0.5 text-sm text-muted">
                  {referenceInfo.designation}
                  {referenceInfo.company ? `, ${referenceInfo.company}` : ''}
                </p>
                <a
                  href={`mailto:${referenceInfo.email}`}
                  className="mt-1 inline-block text-sm font-medium text-ink hover:underline"
                >
                  {referenceInfo.email}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* --------------------- about / experience / contact ------------------- */}
        <section className="grid gap-12 border-t border-line pb-16 pt-12 md:grid-cols-2 lg:grid-cols-[1fr_1.2fr_1fr]">
          <div id="about" className="scroll-mt-28">
            <SectionHeading>About</SectionHeading>
            <div className="mt-4 flex items-start gap-4">
              <img
                src="/profile.jpg"
                alt={personalInfo.name}
                className="h-16 w-16 shrink-0 rounded-full border border-line object-cover object-top"
              />
              <div>
                <p className="text-[15px] font-semibold text-ink">{personalInfo.name}</p>
                <p className="text-sm text-muted">{personalInfo.title}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">{personalInfo.careerObjective}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {personalInfo.subTitles.map((role) => (
                <TagPill key={role}>{role}</TagPill>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading>Experience</SectionHeading>
            <ol className="relative ml-1.5 mt-5 space-y-8 border-l border-line pl-6">
              {experiences.map((exp) => (
                <li key={exp.id} className="relative">
                  <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-cream bg-ink" />
                  <p className="text-[15px] font-semibold text-ink">{exp.role}</p>
                  <p className="mt-0.5 text-sm text-muted">
                    {exp.company} · {exp.type}
                  </p>
                  <p className="text-[13px] text-faint">
                    {exp.period} · {exp.location}
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-[13px] leading-relaxed text-muted">
                    {exp.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {exp.techStack.map((tech) => (
                      <TagPill key={tech}>{tech}</TagPill>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div id="contact" className="scroll-mt-28">
            <SectionHeading>Contact</SectionHeading>
            <p className="mt-4 text-2xl font-extrabold leading-snug tracking-tight text-ink">
              Let&rsquo;s build
              <br />
              something useful.
            </p>
            <a
              href={`mailto:${personalInfo.email}`}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-black sm:w-auto sm:min-w-[220px]"
            >
              <Mail className="h-4 w-4" /> Contact
            </a>
            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <a href={personalInfo.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 font-medium text-ink hover:underline">
                  <Github className="h-[18px] w-[18px]" /> github.com/2210alphAroni
                </a>
              </li>
              <li>
                <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 font-medium text-ink hover:underline">
                  <Linkedin className="h-[18px] w-[18px]" /> LinkedIn
                </a>
              </li>
              <li>
                <a href={personalInfo.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 font-medium text-ink hover:underline">
                  <WhatsAppIcon className="h-[18px] w-[18px]" /> WhatsApp
                </a>
              </li>
            </ul>
            <div className="mt-6 space-y-1.5 text-sm text-muted">
              <p>
                <a href={`mailto:${personalInfo.email}`} className="hover:text-ink hover:underline">
                  {personalInfo.email}
                </a>
              </p>
              <p>
                <a href={`tel:${personalInfo.phone}`} className="hover:text-ink hover:underline">
                  {personalInfo.phone}
                </a>
              </p>
              <p>{personalInfo.address}</p>
              <p>
                <a href={personalInfo.portfolio} target="_blank" rel="noreferrer" className="hover:text-ink hover:underline">
                  {personalInfo.portfolio.replace('https://', '')}
                </a>
              </p>
              <p className="pt-1 text-[13px] text-faint">{personalInfo.availability}</p>
            </div>
          </div>
        </section>
      </main>

      {/* ------------------------------- footer ------------------------------- */}
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center gap-x-6 gap-y-2 px-5 py-6 text-sm text-muted sm:px-8">
          <p>© 2026 {personalInfo.name}</p>
          <nav className="flex items-center gap-5 font-medium">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href} className="hover:text-ink">
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="ml-auto inline-flex items-center gap-1.5 font-semibold text-ink hover:underline"
          >
            <Github className="h-4 w-4" /> GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}
