import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowUp,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight as ArrowUpRightIcon,
  ChevronDown as ChevronDownIcon,
} from 'lucide-react';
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

const PHONE_DISPLAY = '+880 1727 687830';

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

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

const SectionHeading: React.FC<{ children: React.ReactNode; id?: string }> = ({ children, id }) => {
  return (
    <h2 id={id} className="scroll-mt-28 text-[22px] font-bold tracking-tight text-ink">
      {children}
    </h2>
  );
};

const TagPill: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <span className="inline-flex items-center rounded-full bg-chip px-2.5 py-1 text-[11px] font-medium text-muted">
      {children}
    </span>
  );
};

/** Fade-up reveal on first scroll into view (once). Reduced-motion safe via CSS. */
const Reveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
  id?: string;
}> = ({ children, className = '', delay = 0, id }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      id={id}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
};

/**
 * CSS 3D tilt following the mouse. Desktop fine-pointer only;
 * disabled for touch and prefers-reduced-motion.
 */
const Tilt: React.FC<{
  children: React.ReactNode;
  maxDeg?: number;
  lift?: boolean;
  className?: string;
}> = ({ children, maxDeg = 8, lift = false, className = '' }) => {
  const innerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = innerRef.current;
    if (!el || reducedMotion || e.pointerType !== 'mouse' || e.buttons !== 0) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transition = 'transform 0.15s ease-out';
    el.style.transform = `rotateX(${(-py * maxDeg).toFixed(2)}deg) rotateY(${(px * maxDeg).toFixed(2)}deg)${
      lift ? ' translateY(-4px) scale(1.01)' : ''
    }`;
  };

  const handleLeave = () => {
    const el = innerRef.current;
    if (!el) return;
    el.style.transition = 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)';
    el.style.transform = 'rotateX(0deg) rotateY(0deg)';
  };

  return (
    <div className={`tilt-wrap ${className}`} onPointerMove={handleMove} onPointerLeave={handleLeave}>
      <div ref={innerRef} className="tilt h-full">
        {children}
      </div>
    </div>
  );
};

/* --------------------------- 3D ring carousel --------------------------- */

const RING_STEP = 360 / projectsData.length;

interface RingMetrics {
  cardW: number;
  cardH: number;
  radius: number;
  perspective: number;
  stageH: number;
}

function ringMetrics(stageW: number): RingMetrics {
  // Radius keeps card planes from intersecting (chord >= card width),
  // perspective keeps the front card ~1.3x its layout size.
  if (stageW >= 1024) return { cardW: 260, cardH: 226, radius: 590, perspective: 2550, stageH: 348 };
  if (stageW >= 640) return { cardW: 220, cardH: 204, radius: 495, perspective: 2145, stageH: 308 };
  return { cardW: 152, cardH: 160, radius: 342, perspective: 1480, stageH: 252 };
}

const RingCard: React.FC<{
  project: Project;
  metrics: RingMetrics;
  transform: string;
  dim: number;
  zIndex: number;
  isFront: boolean;
  onSelect: () => void;
}> = ({ project, metrics, transform, dim, zIndex, isFront, onSelect }) => (
  <div
    role="button"
    tabIndex={-1}
    aria-label={isFront ? project.title : `Show ${project.title}`}
    onClick={onSelect}
    className={`absolute left-1/2 top-1/2 overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_18px_40px_-18px_rgba(22,22,19,0.45)] [backface-visibility:hidden] ${
      isFront ? '' : 'cursor-pointer'
    }`}
    style={{
      width: metrics.cardW,
      height: metrics.cardH,
      marginLeft: -metrics.cardW / 2,
      marginTop: -metrics.cardH / 2,
      transform,
      zIndex,
    }}
  >
    <div className="relative aspect-[16/9] overflow-hidden bg-chip">
      {project.imageUrl ? (
        <img
          src={project.imageUrl}
          alt={`${project.title} screenshot`}
          loading="lazy"
          draggable={false}
          className="h-full w-full select-none object-cover object-top"
        />
      ) : (
        <div
          className={`flex h-full w-full flex-col items-center justify-center gap-1 bg-gradient-to-br ${project.imageBg} px-4 text-center`}
          aria-label={`${project.title} — private project, no public screenshot`}
        >
          <span className="text-lg font-extrabold tracking-tight text-white">{project.title}</span>
          <span className="text-[11px] font-medium text-white/80">{project.tagline}</span>
        </div>
      )}
      <span className="absolute right-2.5 top-2.5 rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-ink shadow-sm">
        {project.status}
      </span>
    </div>
    <div className="px-4 py-3">
      <h3 className="truncate text-sm font-bold uppercase tracking-wide text-ink">{project.title}</h3>
      <p className="mt-0.5 truncate text-xs font-medium text-faint">{project.tagline}</p>
    </div>
    {/* dim overlay for side cards (keeps the card itself at opacity 1 for clean 3D sorting) */}
    <div
      className="pointer-events-none absolute inset-0 bg-cream transition-opacity duration-200"
      style={{ opacity: dim }}
      aria-hidden="true"
    />
  </div>
);

const ProjectsCarousel: React.FC = () => {
  const total = projectsData.length;
  const reducedMotion = usePrefersReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageW, setStageW] = useState(1056);
  const [angle, setAngle] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const dragRef = useRef<{
    startX: number;
    startAngle: number;
    active: boolean;
    moved: boolean;
    lastX: number;
    lastT: number;
    velocity: number; // deg per ms
  }>({ startX: 0, startAngle: 0, active: false, moved: false, lastX: 0, lastT: 0, velocity: 0 });
  const resumeTimer = useRef<number | undefined>(undefined);
  const angleRef = useRef(0);
  angleRef.current = angle;

  const metrics = ringMetrics(stageW);
  const frontIndex = ((Math.round(-angle / RING_STEP) % total) + total) % total;
  const front = projectsData[frontIndex];

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => setStageW(el.clientWidth));
    ro.observe(el);
    setStageW(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  const rotateBy = useCallback((steps: number) => {
    setAnimate(true);
    setAngle((a) => a - steps * RING_STEP);
  }, []);

  const goTo = useCallback(
    (i: number) => {
      setAnimate(true);
      setAngle((a) => {
        const current = Math.round(-a / RING_STEP);
        let delta = (((i - current) % total) + total) % total;
        if (delta > total / 2) delta -= total;
        return a - delta * RING_STEP;
      });
    },
    [total],
  );

  // Autoplay: one card every 3.8s; pauses on hover/focus/touch/drag.
  useEffect(() => {
    if (paused || reducedMotion) return;
    const id = window.setInterval(() => {
      if (!document.hidden) rotateBy(1);
    }, 3800);
    return () => window.clearInterval(id);
  }, [paused, reducedMotion, rotateBy]);

  const pauseTemporarily = () => {
    setPaused(true);
    window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => setPaused(false), 5000);
  };

  const degPerPx = 120 / Math.max(stageW, 320);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      startX: e.clientX,
      startAngle: angleRef.current,
      active: true,
      moved: false,
      lastX: e.clientX,
      lastT: performance.now(),
      velocity: 0,
    };
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
    setAnimate(false);
    setPaused(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active) return;
    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > 8) drag.moved = true;
    if (!drag.moved) return;
    const now = performance.now();
    const dt = now - drag.lastT;
    if (dt > 0) {
      const instVelocity = ((e.clientX - drag.lastX) * degPerPx) / dt;
      drag.velocity = drag.velocity * 0.7 + instVelocity * 0.3;
    }
    drag.lastX = e.clientX;
    drag.lastT = now;
    setAngle(drag.startAngle + dx * degPerPx);
  };

  const endDrag = () => {
    const drag = dragRef.current;
    if (!drag.active) return;
    drag.active = false;
    if (drag.moved) {
      const velocity = Math.max(-0.6, Math.min(0.6, drag.velocity));
      const projected = angleRef.current + velocity * 160;
      const snapped = Math.round(projected / RING_STEP) * RING_STEP;
      setAnimate(true);
      setAngle(snapped);
    }
    pauseTemporarily();
  };

  const onClickCapture = (e: React.MouseEvent) => {
    if (dragRef.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      dragRef.current.moved = false;
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      rotateBy(1);
      pauseTemporarily();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      rotateBy(-1);
      pauseTemporarily();
    }
  };

  const primaryUrl = front.liveUrl ?? front.codeUrl;
  const hasBothLinks = Boolean(front.liveUrl && front.codeUrl);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-3">
        <SectionHeading id="projects">Featured projects</SectionHeading>
        <span className="text-sm text-faint">{total} projects</span>
        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              rotateBy(-1);
              pauseTemporarily();
            }}
            aria-label="Previous project"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-ink transition hover:border-ink/40 hover:bg-chip"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => {
              rotateBy(1);
              pauseTemporarily();
            }}
            aria-label="Next project"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-ink transition hover:border-ink/40 hover:bg-chip"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* 3D ring stage */}
      <div
        ref={stageRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured projects 3D carousel — drag to rotate"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        className="relative mt-2 cursor-grab touch-pan-y select-none overflow-hidden outline-none [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)] focus-visible:ring-2 focus-visible:ring-ink/30 active:cursor-grabbing"
        style={{ height: metrics.stageH }}
      >
        <div className="absolute inset-0" style={{ perspective: `${metrics.perspective}px` }}>
        <div
          className="absolute inset-0 [transform-style:preserve-3d]"
          style={{
            transform: `rotateY(${angle}deg)`,
            transition:
              animate && !reducedMotion ? 'transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
          }}
        >
          {projectsData.map((project, i) => {
            const facing = ((i * RING_STEP + angle) % 360 + 360) % 360;
            const cos = Math.cos((facing * Math.PI) / 180);
            const dim = cos <= 0 ? 0.85 : (1 - Math.pow(cos, 0.65)) * 0.72;
            return (
              <RingCard
                key={project.id}
                project={project}
                metrics={metrics}
                transform={`rotateY(${i * RING_STEP}deg) translateZ(${metrics.radius}px)`}
                dim={dim}
                zIndex={Math.round(100 + cos * 100)}
                isFront={i === frontIndex}
                onSelect={() => {
                  goTo(i);
                  pauseTemporarily();
                }}
              />
            );
          })}
        </div>
        </div>
      </div>
      <p className="mt-1 text-center text-xs font-medium text-faint">Drag to rotate · tap a card to bring it front</p>

      {/* front project info panel */}
      <div className="mx-auto mt-6 max-w-2xl text-center">
        <div key={front.id} className="panel-in">
          <p className="text-xs font-semibold uppercase tracking-widest text-faint">
            {front.category} · {front.status}
          </p>
          <h3 className="mt-1.5 text-xl font-extrabold uppercase tracking-wide text-ink">{front.title}</h3>
          <p className="mt-0.5 text-sm font-medium text-faint">{front.tagline}</p>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted">{front.description}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-1.5">
            {front.stack.map((tech) => (
              <TagPill key={tech}>{tech}</TagPill>
            ))}
          </div>
          <details className="project-details mt-2 text-left">
            <summary className="flex min-h-10 items-center justify-center gap-1 text-[13px] font-semibold text-ink hover:underline">
              Details <ChevronDownIcon className="chev h-3.5 w-3.5" />
            </summary>
            <div className="mx-auto mt-2 max-w-xl space-y-2.5 text-[13px] leading-relaxed text-muted">
              <p>{front.fullDescription}</p>
              <ul className="list-disc space-y-1 pl-4">
                {front.keyFeatures.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          </details>
          <div className="mt-2 flex items-center justify-center gap-5">
            {primaryUrl ? (
              <a
                href={primaryUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-1 rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-black"
              >
                View Project <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="inline-flex min-h-11 items-center rounded-lg border border-line bg-paper px-5 py-2.5 text-sm font-medium text-faint">
                Private project
              </span>
            )}
            {hasBothLinks && (
              <a
                href={front.codeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-ink hover:underline"
              >
                Code <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-center gap-4">
          <span className="shrink-0 text-sm font-semibold tabular-nums text-ink" aria-live="polite">
            {String(frontIndex + 1).padStart(2, '0')} / {total}
          </span>
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-chip" aria-hidden="true">
            <div
              className="h-full rounded-full bg-ink transition-all duration-500"
              style={{ width: `${((frontIndex + 1) / total) * 100}%` }}
            />
          </div>
          <div className="hidden shrink-0 items-center sm:flex">
            {projectsData.map((project, i) => (
              <button
                key={project.id}
                type="button"
                onClick={() => {
                  goTo(i);
                  pauseTemporarily();
                }}
                aria-label={`Go to project ${i + 1}: ${project.title}`}
                aria-current={i === frontIndex || undefined}
                className="flex h-10 w-6 items-center justify-center"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    i === frontIndex ? 'w-6 bg-ink' : 'w-2 bg-line hover:bg-faint'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ------------------------------- back to top ------------------------------- */

const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })}
      className={`fixed z-50 flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white shadow-[0_10px_28px_-8px_rgba(22,22,19,0.55)] transition-all duration-300 hover:bg-black ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
      style={{
        bottom: 'calc(1.25rem + env(safe-area-inset-bottom))',
        right: 'calc(1.25rem + env(safe-area-inset-right))',
      }}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
};

/* ---------------------------------- footer --------------------------------- */

const Footer: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const waNumber = personalInfo.phone.replace(/\D/g, '');
  const composed = [
    `Hi Roni, I'm ${name.trim() || 'a visitor from your portfolio'}.`,
    message.trim(),
    email.trim() ? `My email: ${email.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n\n');
  const whatsappHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(composed)}`;
  const mailHref = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    `Portfolio message${name.trim() ? ` from ${name.trim()}` : ''}`,
  )}&body=${encodeURIComponent(composed)}`;

  const inputClass =
    'w-full rounded-lg border border-line bg-cream px-3.5 py-2.5 text-sm text-ink placeholder:text-faint outline-none transition focus:border-ink/40 focus:ring-2 focus:ring-ink/10';

  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1fr_0.7fr_1.3fr]">
          <Reveal>
            <div className="flex items-center gap-3">
              <img
                src="/profile.jpg"
                alt={personalInfo.name}
                className="h-11 w-11 rounded-full object-cover object-top ring-2 ring-line"
              />
              <div>
                <p className="text-[15px] font-bold text-ink">{personalInfo.name}</p>
                <p className="text-[13px] text-muted">{personalInfo.title}</p>
              </div>
            </div>
            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex min-h-10 items-center gap-2.5 font-medium text-ink hover:underline"
                >
                  <Mail className="h-[18px] w-[18px] shrink-0" /> {personalInfo.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="inline-flex min-h-10 items-center gap-2.5 font-medium text-ink hover:underline"
                >
                  <Phone className="h-[18px] w-[18px] shrink-0" /> {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-start gap-2.5 pt-1.5 text-muted">
                <MapPin className="mt-0.5 h-[18px] w-[18px] shrink-0 text-ink" />
                <span>{personalInfo.address}</span>
              </li>
            </ul>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition hover:border-ink/40 hover:bg-chip"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition hover:border-ink/40 hover:bg-chip"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={personalInfo.whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label="Chat on WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition hover:border-ink/40 hover:bg-chip"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h3 className="text-sm font-bold uppercase tracking-wide text-ink">Quick links</h3>
            <nav className="mt-4 flex flex-col items-start">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-sm font-medium text-muted hover:text-ink hover:underline"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#skills"
                className="inline-flex min-h-11 items-center text-sm font-medium text-muted hover:text-ink hover:underline"
              >
                Skills
              </a>
              <a
                href="#education"
                className="inline-flex min-h-11 items-center text-sm font-medium text-muted hover:text-ink hover:underline"
              >
                Education
              </a>
            </nav>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-cream px-3.5 py-1.5 text-[13px] font-medium text-muted">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              {personalInfo.availability}
            </p>
          </Reveal>

          <Reveal delay={200}>
            <h3 className="text-sm font-bold uppercase tracking-wide text-ink">Send me a message</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Write your message and send it straight to my WhatsApp or email — no account needed.
            </p>
            <form className="mt-5 space-y-3.5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label htmlFor="footer-name" className="mb-1.5 block text-[13px] font-semibold text-ink">
                    Your name
                  </label>
                  <input
                    id="footer-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="footer-email" className="mb-1.5 block text-[13px] font-semibold text-ink">
                    Your email
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="footer-message" className="mb-1.5 block text-[13px] font-semibold text-ink">
                  Message
                </label>
                <textarea
                  id="footer-message"
                  rows={4}
                  placeholder="Hi Roni, I would like to talk about…"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={`${inputClass} resize-y`}
                />
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#1faa55] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#178a44]"
                >
                  <WhatsAppIcon className="h-[18px] w-[18px]" /> Send via WhatsApp
                </a>
                <a
                  href={mailHref}
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-black"
                >
                  <Mail className="h-[18px] w-[18px]" /> Send via Email
                </a>
              </div>
            </form>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-6 text-sm text-muted">
          <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
          <nav className="flex items-center gap-5 font-medium">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href} className="inline-flex min-h-10 items-center hover:text-ink">
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="ml-auto inline-flex min-h-10 items-center gap-1.5 font-semibold text-ink hover:underline"
          >
            <Github className="h-4 w-4" /> GitHub
          </a>
        </div>
      </div>
    </footer>
  );
};

/* ----------------------------------- app ----------------------------------- */

/* ------------------------------ splash screen ----------------------------- */
/* Round photo + filling bar, then the site opens. Works identically online
   and offline (full site is cached by the service worker); never blocks. */

function SplashScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);
  const doneRef = useRef(false);
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    setProgress(100);
    setTimeout(() => setFading(true), reduced ? 60 : 280);
    setTimeout(onDone, reduced ? 180 : 720);
  }, [onDone, reduced]);

  useEffect(() => {
    const started = Date.now();
    const duration = reduced ? 250 : 1400;
    const tick = setInterval(() => {
      const t = Math.min((Date.now() - started) / duration, 1);
      // ease-out fill
      setProgress(Math.round((1 - Math.pow(1 - t, 2)) * 100));
      if (t >= 1) {
        clearInterval(tick);
        finish();
      }
    }, 40);
    // Hard cap: never trap the user behind the splash.
    const hardCap = setTimeout(finish, 3000);
    return () => {
      clearInterval(tick);
      clearTimeout(hardCap);
    };
  }, [finish, reduced]);

  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-cream px-6 text-center transition-opacity duration-500 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <img
        src="/profile.jpg"
        alt={personalInfo.name}
        className="splash-photo h-24 w-24 rounded-full object-cover object-top shadow-lg ring-2 ring-line"
      />
      <p className="mt-5 text-base font-bold tracking-tight text-ink">{personalInfo.name}</p>
      <p className="mt-0.5 text-xs font-medium uppercase tracking-widest text-muted">
        My Portfolio
      </p>
      <div className="mt-6 h-1.5 w-52 overflow-hidden rounded-full bg-line">
        <div
          className="h-full rounded-full bg-ink transition-[width] duration-100 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-2.5 text-xs font-medium tabular-nums text-muted">{progress}%</p>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [splashVisible, setSplashVisible] = useState(true);

  useEffect(() => {
    // Tell the index.html watchdog the shell loaded (hides last-resort fallback).
    (window as unknown as { __appBooted?: boolean }).__appBooted = true;
    const el = document.getElementById('no-internet-fallback');
    if (el) el.style.display = 'none';
  }, []);

  useEffect(() => {
    document.body.style.overflow = splashVisible ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [splashVisible]);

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
    <div id="home" className="min-h-screen overflow-x-clip bg-cream font-sans text-ink">
      {splashVisible && <SplashScreen onDone={() => setSplashVisible(false)} />}
      {/* ------------------------------- nav ------------------------------- */}
      <header className="sticky top-0 z-40 border-b border-line/70 bg-cream/85 backdrop-blur">
        <div className="mx-auto flex max-w-[1120px] items-center gap-x-6 px-5 py-3.5 sm:px-8">
          <a href="#home" aria-label={`${personalInfo.name} — home`} className="shrink-0 rounded-full">
            <img
              src="/profile.jpg"
              alt={personalInfo.name}
              className="h-10 w-10 rounded-full object-cover object-top ring-2 ring-line"
            />
          </a>
          <nav className="hidden flex-1 items-center justify-center gap-6 text-sm font-medium text-muted sm:flex">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href} className="inline-flex min-h-10 items-center hover:text-ink">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1.5 sm:ml-0">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-2 py-2 text-sm font-semibold text-ink hover:underline"
            >
              <Github className="h-[18px] w-[18px]" />
              <span className="hidden min-[420px]:inline">GitHub</span>
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="relative flex h-11 w-11 items-center justify-center rounded-full text-ink transition hover:bg-ink/5 sm:hidden"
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
            <h1 className="hero-in text-[40px] font-extrabold leading-[1.08] tracking-tight text-ink sm:text-[54px]">
              Hey, I&rsquo;m Roni.
              <br />
              I build reliable software.
            </h1>
            <p
              className="hero-in mt-5 max-w-[540px] text-[15px] leading-relaxed text-muted sm:text-base"
              style={{ animationDelay: '120ms' }}
            >
              {personalInfo.title}. Detail-oriented professional with hands-on experience in software
              systems, database management, and server administration.
            </p>
            <div className="hero-in mt-7 flex flex-wrap gap-3" style={{ animationDelay: '240ms' }}>
              <a
                href="#projects"
                className="inline-flex min-h-11 items-center rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-black"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-11 items-center rounded-lg border border-line bg-paper px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-ink/40"
              >
                Get in Touch
              </a>
            </div>
          </div>

          <div className="hero-in flex flex-col items-start gap-4 lg:items-center" style={{ animationDelay: '180ms' }}>
            <Tilt maxDeg={10}>
              <div className="floaty">
                <img
                  src="/profile.jpg"
                  alt={personalInfo.name}
                  className="h-48 w-48 rounded-full border border-line object-cover object-top shadow-[0_24px_50px_-20px_rgba(22,22,19,0.45)] sm:h-56 sm:w-56"
                />
              </div>
            </Tilt>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-1.5 text-[13px] font-medium text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              Open to opportunities
            </span>
          </div>
        </section>

        {/* ----------------------------- tech stack ----------------------------- */}
        <section className="pb-14">
          <Reveal>
            <SectionHeading>Tech stack</SectionHeading>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {TECH_STACK.map((tech) => (
                <span
                  key={tech.name}
                  className="inline-flex items-center gap-2 rounded-lg border border-line bg-paper px-3 py-2 text-sm font-medium text-ink transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-12px_rgba(22,22,19,0.35)]"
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
          </Reveal>
        </section>

        {/* ------------------------------ projects ----------------------------- */}
        <section className="pb-16">
          <Reveal>
            <ProjectsCarousel />
          </Reveal>
        </section>

        {/* ------------------------------- skills ------------------------------ */}
        <section className="border-t border-line pb-16 pt-12">
          <Reveal>
            <SectionHeading id="skills">Skills</SectionHeading>
          </Reveal>
          <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {skillCategories.map((category, i) => (
              <Reveal key={category.title} delay={i * 90}>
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
              </Reveal>
            ))}
          </div>

          <Reveal>
            <h3 className="mt-12 text-sm font-bold uppercase tracking-wide text-ink">
              Computer operations &amp; systems
            </h3>
          </Reveal>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {coreComputerSkills.map((skill, i) => (
              <Reveal key={skill.category} delay={(i % 4) * 80} className="h-full">
                <div className="h-full rounded-2xl border border-line bg-paper p-4 transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_-18px_rgba(22,22,19,0.35)]">
                  <h4 className="text-sm font-semibold text-ink">{skill.category}</h4>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{skill.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* --------------------- education / certs / more ---------------------- */}
        <section className="border-t border-line pb-16 pt-12">
          <Reveal>
            <SectionHeading id="education">Education &amp; certifications</SectionHeading>
          </Reveal>
          <div className="mt-6 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            <Reveal>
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
            </Reveal>

            <Reveal delay={100}>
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
            </Reveal>

            <Reveal delay={200} className="space-y-10">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wide text-ink">Languages</h3>
                <ul className="mt-4 space-y-4">
                  {languages.map((lang) => (
                    <li key={lang.name}>
                      <p className="text-[15px] font-semibold text-ink">{lang.name}</p>
                      <p className="mt-0.5 text-sm text-muted">{lang.level}</p>
                      {lang.detail && <p className="text-[13px] text-faint">{lang.detail}</p>}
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
                  className="mt-1 inline-flex min-h-10 items-center text-sm font-medium text-ink hover:underline"
                >
                  {referenceInfo.email}
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* --------------------- about / experience / contact ------------------- */}
        <section className="grid gap-12 border-t border-line pb-16 pt-12 md:grid-cols-2 lg:grid-cols-[1fr_1.2fr_1fr]">
          <Reveal id="about" className="scroll-mt-28">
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
          </Reveal>

          <Reveal delay={100}>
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
                    {exp.period}
                    {exp.location ? ` · ${exp.location}` : ''}
                  </p>
                  {exp.points.length > 0 && (
                    <ul className="mt-2 list-disc space-y-1 pl-4 text-[13px] leading-relaxed text-muted">
                      {exp.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                  {exp.techStack.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {exp.techStack.map((tech) => (
                        <TagPill key={tech}>{tech}</TagPill>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal id="contact" delay={200} className="scroll-mt-28">
            <SectionHeading>Contact</SectionHeading>
            <p className="mt-4 text-2xl font-extrabold leading-snug tracking-tight text-ink">
              Let&rsquo;s build
              <br />
              something useful.
            </p>
            <a
              href={`mailto:${personalInfo.email}`}
              className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-black sm:w-auto sm:min-w-[220px]"
            >
              <Mail className="h-4 w-4" /> Contact
            </a>
            <ul className="mt-6 space-y-1 text-sm">
              <li>
                <a href={personalInfo.github} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2.5 font-medium text-ink hover:underline">
                  <Github className="h-[18px] w-[18px]" /> github.com/2210alphAroni
                </a>
              </li>
              <li>
                <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2.5 font-medium text-ink hover:underline">
                  <Linkedin className="h-[18px] w-[18px]" /> LinkedIn
                </a>
              </li>
              <li>
                <a href={personalInfo.whatsapp} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2.5 font-medium text-ink hover:underline">
                  <WhatsAppIcon className="h-[18px] w-[18px]" /> WhatsApp
                </a>
              </li>
            </ul>
            <div className="mt-4 space-y-1.5 text-sm text-muted">
              <p>
                <a href={`mailto:${personalInfo.email}`} className="hover:text-ink hover:underline">
                  {personalInfo.email}
                </a>
              </p>
              <p>
                <a href={`tel:${personalInfo.phone}`} className="hover:text-ink hover:underline">
                  {PHONE_DISPLAY}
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
          </Reveal>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
