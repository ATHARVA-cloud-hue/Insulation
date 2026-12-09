/**
 * The entire motion layer. ~1.5 KB, loaded with `client:idle`.
 *
 * Three jobs:
 *   1. Reveal elements marked `data-reveal` as they scroll into view.
 *   2. Count statistics up to their final value once, when first seen.
 *   3. Draw the pictograms marked `data-draw` on first view.
 *
 * Rules it obeys:
 *   - Only `opacity` and `transform` are animated, so nothing can shift layout
 *     and the work stays on the compositor, off the main thread. INP is
 *     untouched because no handler runs during interaction.
 *   - `prefers-reduced-motion: reduce` short-circuits everything: elements are
 *     shown immediately and counters jump straight to their final value.
 *   - Every observer disconnects once its work is done.
 */

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function prefersReducedMotion(): boolean {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

/** Formats a counter value with Indian-English digit grouping. */
function formatNumber(value: number): string {
  return value.toLocaleString('en-IN');
}

function revealImmediately(): void {
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => {
    element.classList.add('is-revealed');
  });
  document.querySelectorAll<HTMLElement>('[data-draw]').forEach((element) => {
    element.classList.add('is-revealed');
  });
  document.querySelectorAll<HTMLElement>('[data-count-to]').forEach((element) => {
    const target = Number(element.dataset.countTo ?? '0');
    element.textContent = formatNumber(target);
  });
}

function setUpReveals(): void {
  const elements = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (elements.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    },
    // Fire slightly before the element reaches the viewport so the transition
    // is already underway by the time the user can see it.
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );

  elements.forEach((element) => observer.observe(element));
}

/** Measures each shape so the dash animation matches its real path length. */
function measureIcon(svg: SVGElement): void {
  svg
    .querySelectorAll<SVGGeometryElement>('path, line, circle, rect, polyline')
    .forEach((shape) => {
      if (typeof shape.getTotalLength !== 'function') return;
      const length = Math.ceil(shape.getTotalLength());
      if (Number.isFinite(length) && length > 0) {
        shape.style.setProperty('--draw-length', String(length));
      }
    });
}

function setUpDrawnIcons(): void {
  const icons = document.querySelectorAll<SVGElement>('[data-draw]');
  if (icons.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.4 },
  );

  for (const icon of icons) {
    // An icon already on screen stays fully drawn. Arming it here would blank
    // it out and redraw it under the reader's eyes, which looks like a fault
    // rather than an effect.
    const rect = icon.getBoundingClientRect();
    const alreadyVisible = rect.top < window.innerHeight && rect.bottom > 0;
    if (alreadyVisible) continue;

    measureIcon(icon);
    icon.classList.add('is-armed');
    observer.observe(icon);
  }
}

function setUpCounters(): void {
  const counters = document.querySelectorAll<HTMLElement>('[data-count-to]');
  if (counters.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        observer.unobserve(element);

        const target = Number(element.dataset.countTo ?? '0');
        const duration = Number(element.dataset.countDuration ?? '1400');
        if (!Number.isFinite(target) || target <= 0) {
          element.textContent = formatNumber(target);
          continue;
        }

        const start = performance.now();
        const step = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          // Ease-out cubic: fast first, settling gently on the final figure.
          const eased = 1 - Math.pow(1 - progress, 3);
          element.textContent = formatNumber(Math.round(target * eased));
          if (progress < 1) requestAnimationFrame(step);
          else element.textContent = formatNumber(target);
        };
        requestAnimationFrame(step);
      }
    },
    { threshold: 0.5 },
  );

  counters.forEach((counter) => observer.observe(counter));
}

export function initMotion(): void {
  if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
    revealImmediately();
    return;
  }
  setUpReveals();
  setUpDrawnIcons();
  setUpCounters();
}
