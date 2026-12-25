import { useEffect, useRef, useState, type ReactNode } from 'react';
import { gsap, GSAP_EDITORIAL_EASE, ScrollTrigger } from '../lib/gsap';

export const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Hairline GSAP scroll progress bar pinned to the top viewport edge.
 * Scrubs transform: scaleX only (compositor-friendly).
 */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        el,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.18,
          },
        },
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      data-testid="scroll-progress-bar"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left scale-x-0 bg-[var(--color-text-primary)] will-change-transform"
    />
  );
}

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  scaleFrom?: number;
  duration?: number;
  variant?: 'up' | 'clip' | 'fade' | 'left' | 'right';
}

/**
 * GSAP ScrollTrigger reveal supporting smooth upward lift, horizontal drift,
 * or editorial clip-path wipe. Respects prefers-reduced-motion via matchMedia.
 */
export function RevealOnScroll({
  children,
  className = '',
  delay = 0,
  y = 26,
  x = 0,
  scaleFrom = 1,
  duration = 0.72,
  variant = 'up',
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const fromVars: gsap.TweenVars = { opacity: 0 };
      const toVars: gsap.TweenVars = {
        opacity: 1,
        duration,
        delay,
        ease: GSAP_EDITORIAL_EASE,
        clearProps: 'clipPath,transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      };

      if (variant === 'clip') {
        fromVars.clipPath = 'inset(0% 0% 100% 0%)';
        fromVars.y = 22;
        toVars.clipPath = 'inset(0% 0% 0% 0%)';
        toVars.y = 0;
      } else if (variant === 'left') {
        fromVars.x = -30;
        toVars.x = 0;
      } else if (variant === 'right') {
        fromVars.x = 30;
        toVars.x = 0;
      } else if (variant === 'fade') {
        fromVars.scale = scaleFrom;
        toVars.scale = 1;
      } else {
        fromVars.y = y;
        fromVars.x = x;
        fromVars.scale = scaleFrom;
        toVars.y = 0;
        toVars.x = 0;
        toVars.scale = 1;
      }

      gsap.fromTo(el, fromVars, toVars);
    });

    return () => mm.revert();
  }, [delay, duration, scaleFrom, variant, x, y]);

  return (
    <div ref={ref} data-gsap-reveal={variant} className={className}>
      {children}
    </div>
  );
}

/**
 * Animated horizontal hairline rule driven by GSAP ScrollTrigger.
 */
export function AnimatedRule({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        el,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          ease: GSAP_EDITORIAL_EASE,
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        },
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-gsap-rule="true"
      className={`h-px w-full bg-[var(--color-border-emphasized)]/60 will-change-transform ${className}`}
    />
  );
}

/**
 * GSAP ScrollTrigger animated counter.
 */
export function GsapCounter({
  target,
  suffix = '',
  className = '',
}: {
  target: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const state = { val: 0 };
      el.textContent = `0${suffix}`;
      gsap.to(state, {
        val: target,
        duration: 1.05,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true,
        },
        onUpdate: () => {
          el.textContent = `${Math.round(state.val)}${suffix}`;
        },
      });
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      el.textContent = `${target}${suffix}`;
    });

    return () => mm.revert();
  }, [suffix, target]);

  return (
    <span ref={ref} className={`font-tabular-mono ${className}`}>
      {target}
      {suffix}
    </span>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  offsetPx?: number;
  zoomFrom?: number;
  zoomTo?: number;
}

/**
 * GSAP ScrollTrigger scrubbed parallax & gentle scale wrapper for photography.
 */
export function ParallaxFrame({
  children,
  className = '',
  offsetPx = 22,
  zoomFrom = 1.12,
  zoomTo = 1.02,
}: ParallaxFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const layer = layerRef.current;
    if (!container || !layer) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        layer,
        { y: -offsetPx, scale: zoomFrom },
        {
          y: offsetPx,
          scale: zoomTo,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        },
      );
    });

    return () => mm.revert();
  }, [offsetPx, zoomFrom, zoomTo]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <div
        ref={layerRef}
        data-parallax-layer="true"
        className="h-full w-full will-change-transform"
      >
        {children}
      </div>
    </div>
  );
}

interface ZoomScrollStageProps {
  imageSrc: string;
  imageAlt: string;
  children: ReactNode;
  cueLabel?: string;
  fallback?: ReactNode;
}

/**
 * GSAP ScrollTrigger pinned "zoom through the image" showcase stage.
 * - Progress 0.00 -> 0.50: Clear full-bleed photo zooms deeply forward (1x -> 3.3x).
 * - Progress 0.50 -> 1.00: Photo dissolves into depth, dark scrim settles, and the
 *   information emerges cleanly from behind the lens.
 */
export function ZoomScrollStage({
  imageSrc,
  imageAlt,
  children,
  cueLabel = 'Scroll to zoom through',
  fallback,
}: ZoomScrollStageProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isContentActive, setIsContentActive] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const stage = stageRef.current;
    const image = imageRef.current;
    const scrim = scrimRef.current;
    const cue = cueRef.current;
    const content = contentRef.current;
    if (!wrapper || !stage || !image || !scrim || !cue || !content) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.set(image, { scale: 1, opacity: 1 });
      gsap.set(scrim, { opacity: 0.14 });
      gsap.set(cue, { opacity: 1, y: 0 });
      gsap.set(content, { opacity: 0, scale: 0.86, y: 42 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: 'top 64px',
          end: '+=1650',
          pin: stage,
          scrub: 0.65,
          anticipatePin: 1,
          onUpdate: (self) => {
            setIsContentActive(self.progress >= 0.48);
          },
        },
      });

      // Phase 1: Pure forward zoom through the photograph (0 -> 0.56)
      tl.to(cue, { opacity: 0, y: -16, duration: 0.18, ease: 'power1.out' }, 0)
        .to(image, { scale: 3.35, duration: 0.82, ease: 'power2.inOut' }, 0)
        .to(image, { opacity: 0.14, duration: 0.42, ease: 'power2.in' }, 0.36)
        .to(scrim, { opacity: 0.9, duration: 0.42, ease: 'power2.inOut' }, 0.32)
        // Phase 2: Information emerges cleanly after passing through the image
        .to(
          content,
          { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: GSAP_EDITORIAL_EASE },
          0.54,
        )
        // Hold briefly for comfortable reading before unpinning
        .to({}, { duration: 0.22 });

      // Refresh triggers once images/layout finish settling
      const timer = window.setTimeout(() => ScrollTrigger.refresh(), 250);
      return () => window.clearTimeout(timer);
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      setIsContentActive(true);
      gsap.set(image, { scale: 1, opacity: 0.32 });
      gsap.set(scrim, { opacity: 0.72 });
      gsap.set(cue, { opacity: 0 });
      gsap.set(content, { opacity: 1, scale: 1, y: 0 });
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={wrapperRef} className="relative w-full bg-slate-950">
      <div
        ref={stageRef}
        className="relative flex h-[calc(100vh-4rem)] min-h-[500px] w-full items-center justify-center overflow-hidden bg-slate-950"
      >
        <div
          ref={imageRef}
          data-zoom-stage-layer="true"
          className="absolute inset-0 h-full w-full origin-center will-change-transform"
        >
          {fallback ?? (
            <img
              src={imageSrc}
              alt={imageAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
          )}
        </div>

        <div
          ref={scrimRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-slate-950 opacity-15 will-change-[opacity]"
        />

        <div
          ref={cueRef}
          aria-hidden="true"
          data-zoom-stage-cue="true"
          className="pointer-events-none absolute inset-x-0 bottom-8 z-10 flex justify-center px-4 will-change-transform"
        >
          <p className="border-b border-white/60 pb-1 text-xs font-medium tracking-[0.18em] text-white uppercase drop-shadow-sm">
            {cueLabel} ↓
          </p>
        </div>

        <div
          ref={contentRef}
          data-zoom-stage-content="true"
          aria-hidden={!isContentActive}
          className={`relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 will-change-transform ${
            isContentActive ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
