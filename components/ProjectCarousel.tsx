"use client";

import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { Children, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type Props = {
  heading: ReactNode;
  names: string[];
  labels: { region: string; previous: string; next: string; pause: string; play: string };
  children: ReactNode;
};

/**
 * Shows one project at a time and moves on by itself.
 * The timer is the progress bar's CSS animation (see .slide-timer): when it ends, the next slide comes.
 * It waits while the visitor is reading: pointer or focus on the slide, carousel off screen, or paused.
 */
export function ProjectCarousel({ heading, names, labels, children }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const running = !paused && !hovered && !focused && visible;

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function go(index: number) {
    const target = (index + names.length) % names.length;
    setActive(target);
    track.current?.scrollTo({ left: target * track.current.clientWidth });
  }

  /** Follows swipes. Waits until the scroll rests so a long jump does not flicker through slides. */
  function onScroll() {
    clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      const el = track.current;
      if (el) setActive(Math.round(el.scrollLeft / el.clientWidth));
    }, 120);
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    go(active + (event.key === "ArrowRight" ? 1 : -1));
  }

  const round =
    "flex size-13 items-center justify-center rounded-full bg-accent text-on-accent transition-colors hover:bg-ink hover:text-paper";

  return (
    <div role="group" aria-roledescription="carousel" aria-label={labels.region} onKeyDown={onKeyDown}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        {heading}
        <div className="flex items-center gap-3">
          <p className="mr-1 tabular-nums text-muted" aria-live={running ? "off" : "polite"}>
            <span className="sr-only">{names[active]}, </span>
            {active + 1} / {names.length}
          </p>
          <button
            type="button"
            aria-label={paused ? labels.play : labels.pause}
            onClick={() => setPaused(!paused)}
            className="icon-btn motion-reduce:hidden"
          >
            {paused ? <Play size={20} aria-hidden="true" /> : <Pause size={20} aria-hidden="true" />}
          </button>
          <button type="button" aria-label={labels.previous} onClick={() => go(active - 1)} className={round}>
            <ArrowLeft size={22} aria-hidden="true" />
          </button>
          <button type="button" aria-label={labels.next} onClick={() => go(active + 1)} className={round}>
            <ArrowRight size={22} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={track}
        onScroll={onScroll}
        onPointerEnter={(event) => setHovered(event.pointerType === "mouse")}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="carousel-track mt-10 flex snap-x snap-mandatory overflow-x-auto rounded-3xl bg-surface"
      >
        {Children.map(children, (slide, i) => (
          <div inert={i !== active} className="w-full shrink-0 snap-start snap-always">
            {slide}
          </div>
        ))}
      </div>

      <ul className="mt-5 grid grid-flow-col gap-2 sm:gap-3" style={{ gridAutoColumns: "minmax(0, 1fr)" }}>
        {names.map((name, i) => (
          <li key={name}>
            <button
              type="button"
              aria-label={name}
              aria-current={i === active}
              onClick={() => go(i)}
              className="block w-full py-2 text-left text-sm text-muted transition-colors hover:text-ink aria-[current=true]:font-semibold aria-[current=true]:text-ink"
            >
              <span className="block h-1.5 overflow-hidden rounded-full bg-line">
                {i === active && (
                  <span
                    className="slide-timer"
                    style={{ animationPlayState: running ? "running" : "paused" }}
                    onAnimationEnd={() => go(active + 1)}
                  />
                )}
              </span>
              <span className="mt-2 hidden truncate md:block">{name}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
