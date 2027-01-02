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
    <h2 id={id} className="heading-6 scroll-mt-32 tracking-tight text-ink">
      {children}
    </h2>
  );
};

const TagPill: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <span className="caption-4 inline-flex items-center rounded-full bg-chip px-3 py-1 text-muted">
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
  dataNavSection?: string;
}> = ({ children, className = '', delay = 0, id, dataNavSection }) => {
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
      data-nav-section={dataNavSection}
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
    el.style.transition = 'transform 300ms cubic-bezier(0.22, 1, 0.36, 1)';
    el.style.transform = `rotateX(${(-py * maxDeg).toFixed(2)}deg) rotateY(${(px * maxDeg).toFixed(2)}deg)${
      lift ? ' translateY(-4px) scale(1.01)' : ''
    }`;
  };

  const handleLeave = () => {
    const el = innerRef.current;
    if (!el) return;
    el.style.transition = 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)';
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
  if (stageW >= 1024) return { cardW: 260, cardH: 226, radius: 640, perspective: 2765, stageH: 348 };
  if (stageW >= 640) return { cardW: 220, cardH: 204, radius: 540, perspective: 2335, stageH: 308 };
  return { cardW: 152, cardH: 160, radius: 375, perspective: 1620, stageH: 252 };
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
          width={640}
          height={360}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="h-full w-full select-none object-cover object-top"
        />
      ) : (
        <div
          className={`flex h-full w-full flex-col items-center justify-center gap-1 bg-gradient-to-br ${project.imageBg} px-4 text-center`}
          aria-label={`${project.title} — private project, no public screenshot`}
        >
          <span className="heading-6 tracking-tight text-white">{project.title}</span>
          <span className="caption-4 text-white/80">{project.tagline}</span>
        </div>
      )}
      <span className="caption-3 absolute right-2 top-2 rounded-full bg-white/90 px-2 py-0 uppercase tracking-wide text-ink shadow-sm">
        {project.status}
      </span>
    </div>
    <div className="px-4 py-3">
      <h3 className="body-4 truncate uppercase tracking-wide text-ink">{project.title}</h3>
      <p className="caption-4 mt-1 truncate text-faint">{project.tagline}</p>
    </div>
    {/* dim overlay for side cards (keeps the card itself at opacity 1 for clean 3D sorting) */}
    <div
      className="pointer-events-none absolute inset-0 bg-cream transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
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
        <span className="caption-2 text-faint">{total} projects</span>
        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              rotateBy(-1);
              pauseTemporarily();
            }}
            aria-label="Previous project"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-ink transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-ink/40 hover:bg-chip hover:shadow-[0_12px_24px_-16px_rgba(22,22,19,0.45)]"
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
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-ink transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-ink/40 hover:bg-chip hover:shadow-[0_12px_24px_-16px_rgba(22,22,19,0.45)]"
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
              animate && !reducedMotion ? 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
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
      <p className="caption-4 mt-2 text-center text-faint">Drag to rotate · tap a card to bring it front</p>

      {/* front project info panel */}
      <div className="mx-auto mt-6 max-w-2xl text-center">
        <div key={front.id} className="panel-in">
          <p className="caption-3 uppercase tracking-widest text-faint">
            {front.category} · {front.status}
          </p>
          <h3 className="heading-6 mt-2 uppercase tracking-wide text-ink">{front.title}</h3>
          <p className="title-4 mt-1 text-faint">{front.tagline}</p>
          <p className="body-6 mx-auto mt-3 max-w-xl text-muted">{front.description}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {front.stack.map((tech) => (
              <TagPill key={tech}>{tech}</TagPill>
            ))}
          </div>
          <details className="project-details mt-2 text-left">
            <summary className="button-sm flex min-h-10 items-center justify-center gap-2 text-ink hover:underline">
              Details <ChevronDownIcon className="chev h-3.5 w-3.5" />
            </summary>
            <div className="caption-5 mx-auto mt-2 max-w-xl space-y-2 text-muted">
              <p>{front.fullDescription}</p>
              <ul className="list-disc space-y-1 pl-4">
                {front.keyFeatures.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          </details>
          <div className="mt-2 flex items-center justify-center gap-6">
            {primaryUrl ? (
              <a
                href={primaryUrl}
                target="_blank"
                rel="noreferrer"
                className="button-sm inline-flex min-h-11 items-center gap-2 rounded-lg bg-ink px-3 py-2 text-white transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-black"
              >
                View Project <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="button-sm inline-flex min-h-11 items-center rounded-lg border border-line bg-paper px-3 py-2 text-faint">
                Private project
              </span>
            )}
            {hasBothLinks && (
              <a
                href={front.codeUrl}
                target="_blank"
                rel="noreferrer"
                className="button-sm inline-flex min-h-11 items-center gap-2 text-ink hover:underline"
              >
                Code <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-center gap-4">
          <span className="body-4 shrink-0 tabular-nums text-ink" aria-live="polite">
            {String(frontIndex + 1).padStart(2, '0')} / {total}
          </span>
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-chip" aria-hidden="true">
            <div
              className="h-full w-full origin-left rounded-full bg-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `scaleX(${(frontIndex + 1) / total})` }}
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
                  className={`block h-2 w-6 origin-center rounded-full transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    i === frontIndex ? 'scale-x-100 bg-ink' : 'scale-x-[0.333] bg-line hover:bg-faint'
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


/* ----------------------------- tagline reveal ----------------------------- */

const TAGLINE =
  'Backend systems, databases and server configuration, built carefully and maintained reliably for real users.';

const TaglineReveal: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const words = TAGLINE.split(' ');
  const [activeCount, setActiveCount] = useState(reducedMotion ? words.length : 0);

  useEffect(() => {
    if (reducedMotion) {
      setActiveCount(words.length);
      return;
    }
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let listening = false;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const start = window.innerHeight * 0.88;
      const end = window.innerHeight * 0.34;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / Math.max(start - end, 1)));
      setActiveCount(Math.ceil(progress * words.length));
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(
      (entries) => {
        const near = entries.some((entry) => entry.isIntersecting);
        if (near && !listening) {
          listening = true;
          window.addEventListener('scroll', onScroll, { passive: true });
          update();
        } else if (!near && listening) {
          listening = false;
          window.removeEventListener('scroll', onScroll);
          update();
        }
      },
      { rootMargin: '25% 0px 25% 0px' },
    );
    io.observe(el);
    update();
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [reducedMotion, words.length]);

  return (
    <section ref={ref} aria-label="What Roni builds" className="py-16 sm:py-20">
      <p className="heading-4 sm-heading-3 max-w-[680px] tracking-tight text-ink">
        {words.map((word, i) => (
          <React.Fragment key={`${word}-${i}`}>
            <span className={`tagline-word ${i < activeCount ? 'is-active' : ''}`}>{word}</span>
            {i < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        ))}
      </p>
    </section>
  );
};

/* ------------------------------- back to top ------------------------------- */

const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setVisible(window.scrollY > 400);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })}
      className={`fixed z-50 flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white shadow-[0_10px_28px_-8px_rgba(22,22,19,0.55)] transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-black ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
      style={{
        bottom: 'calc(1rem + env(safe-area-inset-bottom))',
        right: 'calc(1rem + env(safe-area-inset-right))',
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
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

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
    'body-6 w-full rounded-lg border border-line bg-cream px-4 py-2 text-ink placeholder:text-faint outline-none transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus:border-ink/40 focus:ring-2 focus:ring-ink/10 aria-[invalid=true]:border-red-700/60';

  const validate = () => {
    const next: { name?: string; email?: string; message?: string } = {};
    if (!name.trim()) next.name = 'Please write your name.';
    if (!email.trim()) next.email = 'Please write your email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = 'Please write a valid email address.';
    if (!message.trim()) next.message = 'Please write a short message.';
    setErrors(next);
    return next;
  };

  const handleSend = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const next = validate();
    const first = next.name ? 'footer-name' : next.email ? 'footer-email' : next.message ? 'footer-message' : '';
    if (first) {
      e.preventDefault();
      document.getElementById(first)?.focus();
    }
  };

  const clearError = (field: 'name' | 'email' | 'message') =>
    setErrors((current) => ({ ...current, [field]: undefined }));

  return (
    <footer data-nav-section="contact" className="border-t border-line bg-paper">
      <div className="mx-auto max-w-[1120px] px-4 py-12 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1fr_0.7fr_1.3fr]">
          <Reveal>
            <div className="flex items-center gap-3">
              <img
                src="/profile.webp"
                alt={personalInfo.name}
                width={480}
                height={480}
                loading="lazy"
                decoding="async"
                className="h-11 w-11 rounded-full object-cover object-top ring-2 ring-line"
              />
              <div>
                <p className="title-4 font-bold text-ink">{personalInfo.name}</p>
                <p className="caption-5 text-muted">{personalInfo.title}</p>
              </div>
            </div>
            <ul className="mt-6 space-y-3 body-6">
              <li>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex min-h-10 items-center gap-2 font-medium text-ink hover:underline"
                >
                  <Mail className="h-[18px] w-[18px] shrink-0" /> {personalInfo.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="inline-flex min-h-10 items-center gap-2 font-medium text-ink hover:underline"
                >
                  <Phone className="h-[18px] w-[18px] shrink-0" /> {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-start gap-2 pt-1 text-muted">
                <MapPin className="mt-0.5 h-[18px] w-[18px] shrink-0 text-ink" />
                <span>{personalInfo.address}</span>
              </li>
            </ul>
            <div className="mt-4 flex items-center gap-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-ink/40 hover:bg-chip"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-ink/40 hover:bg-chip"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={personalInfo.whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label="Chat on WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-ink/40 hover:bg-chip"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h3 className="body-4 uppercase tracking-wide text-ink">Quick links</h3>
            <nav className="mt-4 flex flex-col items-start">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="inline-flex min-h-11 items-center body-5 text-muted hover:text-ink hover:underline"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#skills"
                className="inline-flex min-h-11 items-center body-5 text-muted hover:text-ink hover:underline"
              >
                Skills
              </a>
              <a
                href="#education"
                className="inline-flex min-h-11 items-center body-5 text-muted hover:text-ink hover:underline"
              >
                Education
              </a>
            </nav>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-cream px-3 py-1 caption-4 text-muted">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              {personalInfo.availability}
            </p>
          </Reveal>

          <Reveal delay={200}>
            <h3 className="body-4 uppercase tracking-wide text-ink">Send me a message</h3>
            <p className="mt-2 body-6 text-muted">
              Write your message and send it straight to my WhatsApp or email — no account needed.
            </p>
            <form className="mt-4 space-y-3" onSubmit={(e) => e.preventDefault()}>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="footer-name" className="mb-1 block caption-3 text-ink">
                    Your name
                  </label>
                  <input
                    id="footer-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'footer-name-error' : undefined}
                    value={name}
                    onChange={(e) => { setName(e.target.value); clearError('name'); }}
                    className={inputClass}
                  />
                  {errors.name && <p id="footer-name-error" className="caption-4 mt-2 text-red-700">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="footer-email" className="mb-1 block caption-3 text-ink">
                    Your email
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'footer-email-error' : undefined}
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); clearError('email'); }}
                    className={inputClass}
                  />
                  {errors.email && <p id="footer-email-error" className="caption-4 mt-2 text-red-700">{errors.email}</p>}
                </div>
              </div>
              <div>
                <label htmlFor="footer-message" className="mb-1 block caption-3 text-ink">
                  Message
                </label>
                <textarea
                  id="footer-message"
                  rows={4}
                  placeholder="Hi Roni, I would like to talk about…"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'footer-message-error' : undefined}
                  value={message}
                  onChange={(e) => { setMessage(e.target.value); clearError('message'); }}
                  className={`${inputClass} resize-y`}
                />
                {errors.message && <p id="footer-message-error" className="caption-4 mt-2 text-red-700">{errors.message}</p>}
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  onClick={handleSend}
                  className="button-sm inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#1faa55] px-3 py-2 text-white transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#178a44]"
                >
                  <WhatsAppIcon className="h-[18px] w-[18px]" /> Send via WhatsApp
                </a>
                <a
                  href={mailHref}
                  onClick={handleSend}
                  className="button-sm inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-ink px-3 py-2 text-white transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-black"
                >
                  <Mail className="h-[18px] w-[18px]" /> Send via Email
                </a>
              </div>
            </form>
          </Reveal>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-6 body-6 text-muted">
          <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
          <nav className="flex items-center gap-4 font-medium">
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
            className="ml-auto inline-flex min-h-10 items-center gap-1 font-semibold text-ink hover:underline"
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
    const duration = reduced ? 200 : 1100;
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
    const hardCap = setTimeout(finish, 2500);
    return () => {
      clearInterval(tick);
      clearTimeout(hardCap);
    };
  }, [finish, reduced]);

  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-cream px-6 text-center transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <img
        src="/profile.webp"
        alt={personalInfo.name}
        width={480}
        height={480}
        fetchPriority="high"
        decoding="async"
        className="splash-photo h-24 w-24 rounded-full object-cover object-top shadow-lg ring-2 ring-line"
      />
      <p className="title-3 mt-6 font-bold tracking-tight text-ink">{personalInfo.name}</p>
      <p className="caption-4 mt-1 uppercase tracking-widest text-muted">
        My Portfolio
      </p>
      <div className="mt-6 h-1.5 w-52 overflow-hidden rounded-full bg-line">
        <div
          className="h-full w-full origin-left rounded-full bg-ink transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `scaleX(${progress / 100})` }}
        />
      </div>
      <p className="caption-4 mt-2 tabular-nums text-muted">{progress}%</p>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [splashVisible, setSplashVisible] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    // Tell the index.html watchdog the shell loaded (hides last-resort fallback).
    (window as unknown as { __appBooted?: boolean }).__appBooted = true;
    const el = document.getElementById('no-internet-fallback');
    if (el) el.style.display = 'none';
  }, []);

  useEffect(() => {
    document.body.style.overflow = splashVisible || menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [splashVisible, menuOpen]);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-nav-section]'));
    if (!sections.length || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const id = visible?.target.getAttribute('data-nav-section');
        if (id) setActiveSection(id);
      },
      { rootMargin: '-32% 0px -58% 0px', threshold: [0, 0.1, 0.25] },
    );
    sections.forEach((section) => io.observe(section));
    return () => io.disconnect();
  }, []);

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
      <a href="#main-content" className="skip-link button-sm">
        Skip to content
      </a>
      {/* ------------------------------- nav ------------------------------- */}
      <header className="sticky top-3 z-50 px-3 sm:top-4 sm:px-4">
        <div className="relative z-50 mx-auto flex w-full max-w-[720px] items-center gap-2 rounded-full border border-line/80 bg-cream/80 py-2 pl-3 pr-2 shadow-[0_16px_40px_-24px_rgba(22,22,19,0.45)] backdrop-blur-xl sm:w-fit sm:max-w-[calc(100vw-32px)] sm:gap-4 sm:pl-3 sm:pr-3">
          <a href="#home" aria-label={`${personalInfo.name} — home`} className="shrink-0 rounded-full">
            <img
              src="/profile.webp"
              alt={personalInfo.name}
              width={480}
              height={480}
              fetchPriority="high"
              decoding="async"
              className="h-10 w-10 rounded-full object-cover object-top ring-2 ring-line"
            />
          </a>
          <nav aria-label="Primary" className="hidden items-center gap-1 sm:flex">
            {NAV_LINKS.map((link) => {
              const active = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.label}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`title-4 inline-flex min-h-10 items-center rounded-full px-3 transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-chip hover:text-ink ${
                    active ? 'bg-chip text-ink' : 'text-muted'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
          <div className="ml-auto flex items-center gap-1 sm:ml-0">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="button-sm inline-flex min-h-10 items-center gap-2 rounded-full px-2 py-2 text-ink transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-chip"
            >
              <Github className="h-[18px] w-[18px]" />
              <span className="hidden min-[420px]:inline">GitHub</span>
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="relative flex h-11 w-11 items-center justify-center rounded-full text-ink transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-ink/5 sm:hidden"
            >
              <span className={`absolute h-[2px] w-5 rounded-full bg-current transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${menuOpen ? 'rotate-45' : '-translate-y-[6px]'}`} />
              <span className={`absolute h-[2px] w-5 rounded-full bg-current transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${menuOpen ? 'scale-x-0 opacity-0' : 'scale-x-100 opacity-100'}`} />
              <span className={`absolute h-[2px] w-5 rounded-full bg-current transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${menuOpen ? '-rotate-45' : 'translate-y-[6px]'}`} />
            </button>
          </div>
        </div>
        {/* Mobile menu: full-height blurred panel with staggered links. */}
        <div
          id="mobile-menu"
          aria-hidden={!menuOpen}
          className={`fixed inset-0 z-40 bg-cream/95 backdrop-blur-2xl transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:hidden ${
            menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
          }`}
        >
          <nav aria-label="Mobile" className="flex h-full flex-col justify-center px-6 pb-16 pt-24">
            {NAV_LINKS.map((link, i) => {
              const active = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.label}
                  href={link.href}
                  tabIndex={menuOpen ? 0 : -1}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`heading-4 flex min-h-16 items-center gap-3 border-b border-line/70 tracking-tight transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:pl-2 hover:text-ink ${
                    menuOpen ? 'menu-link-in' : ''
                  } ${active ? 'text-ink' : 'text-muted'}`}
                  style={{ animationDelay: `${Math.min(i * 60, 400)}ms` }}
                >
                  <span className={`h-2 w-2 rounded-full ${active ? 'bg-ink' : 'bg-line'}`} aria-hidden="true" />
                  {link.label}
                </a>
              );
            })}
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              tabIndex={menuOpen ? 0 : -1}
              className={`button-sm mt-8 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-ink px-3 py-2 text-white transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-black ${menuOpen ? 'menu-link-in' : ''}`}
              style={{ animationDelay: '240ms' }}
            >
              <Github className="h-[18px] w-[18px]" /> GitHub
            </a>
          </nav>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="mx-auto max-w-[1120px] px-4 outline-none sm:px-8">
        {/* ------------------------------- hero ------------------------------ */}
        <section data-nav-section="home" aria-label="Introduction" className="grid items-center gap-10 pb-12 pt-12 sm:pt-16 lg:grid-cols-[1fr_300px] lg:gap-12">
          <div>
            <h1 className="hero-heading hero-in heading-3 sm-heading-2 max-w-[680px] tracking-tight">
              Hey, I&rsquo;m Roni.
              <br />
              I build reliable
              <br />
              software.
            </h1>
            <p
              className="hero-in body-6 sm-body-3 mt-6 max-w-[680px] text-muted"
              style={{ animationDelay: '120ms' }}
            >
              {personalInfo.title}. Detail-oriented professional with hands-on experience in software
              systems, database management, and server administration.
            </p>
            <div className="hero-in mt-8 flex flex-wrap gap-3" style={{ animationDelay: '240ms' }}>
              <a
                href="#projects"
                className="button-sm inline-flex min-h-11 items-center rounded-lg bg-ink px-3 py-2 text-white transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-black hover:shadow-[0_16px_32px_-20px_rgba(22,22,19,0.55)]"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="button-sm inline-flex min-h-11 items-center rounded-lg border border-line bg-paper px-3 py-2 text-ink transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-ink/40 hover:bg-chip"
              >
                Get in Touch
              </a>
            </div>
          </div>

          <div className="hero-in flex flex-col items-start gap-4 lg:items-center" style={{ animationDelay: '180ms' }}>
            <Tilt maxDeg={10}>
              <div className="floaty">
                <img
                  src="/profile.webp"
                  alt={personalInfo.name}
                  width={480}
                  height={480}
                  fetchPriority="high"
                  decoding="async"
                  className="h-48 w-48 rounded-full border border-line object-cover object-top shadow-[0_24px_50px_-20px_rgba(22,22,19,0.45)] sm:h-56 sm:w-56"
                />
              </div>
            </Tilt>
            <span className="caption-4 inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              Open to opportunities
            </span>
          </div>
        </section>

        {/* ----------------------------- tech stack ----------------------------- */}
        <section aria-label="Tech stack" className="pb-4">
          <Reveal>
            <SectionHeading>Tech stack</SectionHeading>
            <div className="mt-4 flex flex-wrap gap-2">
              {TECH_STACK.map((tech) => (
                <span
                  key={tech.name}
                  className="title-4 inline-flex items-center gap-2 rounded-lg border border-line bg-paper px-3 py-2 text-ink transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-12px_rgba(22,22,19,0.35)]"
                >
                  <span
                    className="caption-3 inline-flex h-6 min-w-6 items-center justify-center rounded-none px-1"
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

        <TaglineReveal />

        {/* ------------------------------ projects ----------------------------- */}
        <section data-nav-section="projects" aria-label="Featured projects" className="scroll-mt-24 pb-16">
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
                <h3 className="body-4 uppercase tracking-wide text-ink">{category.title}</h3>
                <ul className="mt-3 space-y-3">
                  {category.skills.map((skill) => (
                    <li key={skill.name}>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="body-5 text-ink">{skill.name}</span>
                        <span className="shrink-0 caption-5 text-faint">
                          {skill.tag} · {skill.experience}
                        </span>
                      </div>
                      <div
                        className="mt-1 h-1 overflow-hidden rounded-full bg-chip"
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
            <h3 className="mt-12 body-4 uppercase tracking-wide text-ink">
              Computer operations &amp; systems
            </h3>
          </Reveal>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {coreComputerSkills.map((skill, i) => (
              <Reveal key={skill.category} delay={(i % 4) * 80} className="h-full">
                <div className="h-full rounded-2xl border border-line bg-paper p-4 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_16px_32px_-18px_rgba(22,22,19,0.35)]">
                  <h4 className="button-sm text-ink">{skill.category}</h4>
                  <p className="mt-1 caption-5 text-muted">{skill.description}</p>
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
              <h3 className="body-4 uppercase tracking-wide text-ink">Education</h3>
              <ul className="mt-4 space-y-6">
                {educationList.map((edu) => (
                  <li key={edu.id}>
                    <p className="title-4 font-semibold text-ink">{edu.program}</p>
                    <p className="mt-0.5 body-6 text-muted">{edu.institute}</p>
                    <p className="mt-1 caption-5 text-faint">
                      {edu.major} · {edu.result} · {edu.year}
                      {edu.location ? ` · ${edu.location}` : ''}
                    </p>
                    {edu.highlights && (
                      <ul className="mt-1 list-disc space-y-0.5 pl-4 caption-5 text-muted">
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
              <h3 className="body-4 uppercase tracking-wide text-ink">Certifications</h3>
              <ul className="mt-4 space-y-4">
                {certificationsAndAchievements.map((cert) => (
                  <li key={cert.id}>
                    <p className="title-4 font-semibold text-ink">{cert.title}</p>
                    <p className="mt-0.5 body-6 text-muted">
                      {cert.issuer} · {cert.date}
                    </p>
                    <p className="mt-1 caption-5 text-muted">{cert.details}</p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={200} className="space-y-10">
              <div>
                <h3 className="body-4 uppercase tracking-wide text-ink">Languages</h3>
                <ul className="mt-4 space-y-4">
                  {languages.map((lang) => (
                    <li key={lang.name}>
                      <p className="title-4 font-semibold text-ink">{lang.name}</p>
                      <p className="mt-0.5 body-6 text-muted">{lang.level}</p>
                      {lang.detail && <p className="caption-5 text-faint">{lang.detail}</p>}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="body-4 uppercase tracking-wide text-ink">Reference</h3>
                <p className="mt-4 title-4 font-semibold text-ink">{referenceInfo.name}</p>
                <p className="mt-0.5 body-6 text-muted">
                  {referenceInfo.designation}
                  {referenceInfo.company ? `, ${referenceInfo.company}` : ''}
                </p>
                <a
                  href={`mailto:${referenceInfo.email}`}
                  className="mt-1 inline-flex min-h-10 items-center body-5 text-ink hover:underline"
                >
                  {referenceInfo.email}
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* --------------------- about / experience / contact ------------------- */}
        <section className="grid gap-12 border-t border-line pb-16 pt-12 md:grid-cols-2 lg:grid-cols-[1fr_1.2fr_1fr]">
          <Reveal id="about" dataNavSection="about" className="scroll-mt-32">
            <SectionHeading>About</SectionHeading>
            <div className="mt-4 flex items-start gap-4">
              <img
                src="/profile.webp"
                alt={personalInfo.name}
                width={480}
                height={480}
                loading="lazy"
                decoding="async"
                className="h-16 w-16 shrink-0 rounded-full border border-line object-cover object-top"
              />
              <div>
                <p className="title-4 font-semibold text-ink">{personalInfo.name}</p>
                <p className="body-6 text-muted">{personalInfo.title}</p>
              </div>
            </div>
            <p className="mt-4 body-6 text-muted">{personalInfo.careerObjective}</p>
            <div className="mt-4 flex flex-wrap gap-1">
              {personalInfo.subTitles.map((role) => (
                <TagPill key={role}>{role}</TagPill>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <SectionHeading>Experience</SectionHeading>
            <ol className="relative ml-1 mt-4 space-y-8 border-l border-line pl-6">
              {experiences.map((exp) => (
                <li key={exp.id} className="relative">
                  <span className="absolute -left-[29px] top-1 h-2.5 w-2.5 rounded-full border-2 border-cream bg-ink" />
                  <p className="title-4 font-semibold text-ink">{exp.role}</p>
                  <p className="mt-0.5 body-6 text-muted">
                    {exp.company} · {exp.type}
                  </p>
                  <p className="caption-5 text-faint">
                    {exp.period}
                    {exp.location ? ` · ${exp.location}` : ''}
                  </p>
                  {exp.points.length > 0 && (
                    <ul className="mt-2 list-disc space-y-1 pl-4 caption-5 text-muted">
                      {exp.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                  {exp.techStack.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {exp.techStack.map((tech) => (
                        <TagPill key={tech}>{tech}</TagPill>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal id="contact" dataNavSection="contact" delay={200} className="scroll-mt-24">
            <SectionHeading>Contact</SectionHeading>
            <p className="mt-4 heading-5 tracking-tight text-ink">
              Let&rsquo;s build
              <br />
              something useful.
            </p>
            <a
              href={`mailto:${personalInfo.email}`}
              className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-ink px-4 py-3 button-sm text-white transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-black sm:w-auto sm:min-w-[220px]"
            >
              <Mail className="h-4 w-4" /> Contact
            </a>
            <ul className="mt-6 space-y-1 body-6">
              <li>
                <a href={personalInfo.github} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 font-medium text-ink hover:underline">
                  <Github className="h-[18px] w-[18px]" /> github.com/2210alphAroni
                </a>
              </li>
              <li>
                <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 font-medium text-ink hover:underline">
                  <Linkedin className="h-[18px] w-[18px]" /> LinkedIn
                </a>
              </li>
              <li>
                <a href={personalInfo.whatsapp} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 font-medium text-ink hover:underline">
                  <WhatsAppIcon className="h-[18px] w-[18px]" /> WhatsApp
                </a>
              </li>
            </ul>
            <div className="mt-4 space-y-1 body-6 text-muted">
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
              <p className="pt-1 caption-5 text-faint">{personalInfo.availability}</p>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
