import { useCallback, useEffect, useRef, useState } from 'react';

const EDGE_ZONE = 0.24; // Leftmost 24% and rightmost 24% trigger horizontal glide
const MAX_GLIDE_SPEED = 14; // Pixels per animation frame at extreme edge

function MilestoneCard({ milestone, idx, total, isCurrent }) {
  const cardRef = useRef(null);

  const handleCardMove = (e) => {
    if (window.innerWidth < 1024) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-py * 4).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg) translateY(-5px)`;
  };

  const handleCardLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = '';
  };

  return (
    <article
      ref={cardRef}
      id={`milestone-${milestone.year}`}
      onPointerMove={handleCardMove}
      onPointerLeave={handleCardLeave}
      className="group/card photo-card box-interactive w-full lg:w-[430px] xl:w-[465px] shrink-0 border border-navy/14 bg-paper p-5 flex flex-col rounded-[6px] lg:group-hover/track:opacity-75 lg:hover:!opacity-100 will-change-transform"
    >
      <div className="flex items-baseline justify-between mb-4">
        <span className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-navy tabular-nums transition-all duration-300 group-hover/card:translate-x-1 group-hover/card:text-red">
          {milestone.year}
        </span>
        <span
          className={`w-2.5 h-2.5 rounded-full border transition-all duration-300 group-hover/card:scale-150 group-hover/card:bg-red group-hover/card:border-red ${
            isCurrent ? 'bg-red border-red scale-110' : 'bg-yellow border-navy/30'
          }`}
          aria-hidden="true"
        />
      </div>

      {/* Responsive Image Frame: archival-to-vivid bloom, sheen sweep, viewfinder brackets & sliding reel badge */}
      <div className="photo-sheen relative aspect-[4/3] w-full overflow-hidden bg-navy mb-5 rounded-[4px]">
        <img
          src={`/images/history-${milestone.year}.jpg`}
          alt={`${milestone.year}: ${milestone.title}`}
          draggable="false"
          className="doc-photo w-full h-full object-cover"
        />
        <div className="viewfinder-frame" aria-hidden="true" />
        {/* Bottom vignette & sliding archival frame label on hover */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-navy/85 via-navy/35 to-transparent translate-y-full group-hover/card:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center justify-between text-xs font-bold text-paper z-11"
          aria-hidden="true"
        >
          <span className="text-yellow tabular-nums">
            0{idx + 1} / 0{total}
          </span>
          <span>{milestone.year}</span>
        </div>
      </div>

      <h3 className="font-display font-bold text-xl sm:text-2xl text-navy mb-2 transition-colors duration-200 group-hover/card:text-red">
        {milestone.title}
      </h3>
      <p className="text-sm sm:text-base text-navy/78 leading-relaxed select-text">
        {milestone.body}
      </p>
    </article>
  );
}

export default function HistorySection({ history }) {
  const viewportRef = useRef(null);
  const progressRef = useRef(null);
  const targetVelocityRef = useRef(0);
  const currentVelocityRef = useRef(0);
  const rafRef = useRef(null);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);

  const syncProgressAndActive = useCallback(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    const maxScroll = Math.max(1, vp.scrollWidth - vp.clientWidth);
    const ratio = Math.min(1, Math.max(0, vp.scrollLeft / maxScroll));

    if (progressRef.current) {
      progressRef.current.style.transform = `scaleX(${Math.max(0.06, ratio)})`;
    }

    const idx = Math.min(
      history.milestones.length - 1,
      Math.round(ratio * (history.milestones.length - 1))
    );
    setActiveIndex(idx);
  }, [history.milestones.length]);

  const startGlideLoop = useCallback(() => {
    if (rafRef.current) return;

    const tick = () => {
      const vp = viewportRef.current;
      if (!vp) {
        rafRef.current = null;
        return;
      }

      currentVelocityRef.current +=
        (targetVelocityRef.current - currentVelocityRef.current) * 0.14;

      if (Math.abs(currentVelocityRef.current) > 0.15 && !isDraggingRef.current) {
        vp.scrollLeft += currentVelocityRef.current;
        syncProgressAndActive();
        rafRef.current = requestAnimationFrame(tick);
      } else {
        currentVelocityRef.current = 0;
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [syncProgressAndActive]);

  useEffect(() => {
    syncProgressAndActive();
    window.addEventListener('resize', syncProgressAndActive);
    return () => {
      window.removeEventListener('resize', syncProgressAndActive);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [syncProgressAndActive]);

  const handlePointerMove = (e) => {
    if (window.innerWidth < 1024) return;
    if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;

    const vp = viewportRef.current;
    if (!vp) return;

    if (isDraggingRef.current) {
      const dx = e.clientX - dragStartXRef.current;
      vp.scrollLeft = dragStartScrollRef.current - dx;
      syncProgressAndActive();
      return;
    }

    const rect = vp.getBoundingClientRect();
    if (rect.width <= 0) return;
    const relX = (e.clientX - rect.left) / rect.width;

    if (relX >= 0 && relX < EDGE_ZONE) {
      const intensity = Math.pow(1 - relX / EDGE_ZONE, 1.35);
      targetVelocityRef.current = -intensity * MAX_GLIDE_SPEED;
      startGlideLoop();
    } else if (relX <= 1 && relX > 1 - EDGE_ZONE) {
      const intensity = Math.pow((relX - (1 - EDGE_ZONE)) / EDGE_ZONE, 1.35);
      targetVelocityRef.current = intensity * MAX_GLIDE_SPEED;
      startGlideLoop();
    } else {
      targetVelocityRef.current = 0;
    }
  };

  const handlePointerLeave = () => {
    isDraggingRef.current = false;
    targetVelocityRef.current = 0;
  };

  const handlePointerDown = (e) => {
    if (window.innerWidth < 1024 || e.button !== 0) return;
    if (e.target.closest('button')) return;
    const vp = viewportRef.current;
    if (!vp) return;
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartScrollRef.current = vp.scrollLeft;
    targetVelocityRef.current = 0;
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const handleTrackKeyDown = (e) => {
    const vp = viewportRef.current;
    if (!vp) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      vp.scrollBy({ left: 460, behavior: 'smooth' });
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      vp.scrollBy({ left: -460, behavior: 'smooth' });
    }
  };

  const scrollToMilestone = (idx) => {
    setActiveIndex(idx);
    targetVelocityRef.current = 0;
    currentVelocityRef.current = 0;

    const viewport = viewportRef.current;
    const card = document.getElementById(`milestone-${history.milestones[idx].year}`);
    if (viewport && card && window.innerWidth >= 1024) {
      const left = Math.max(0, card.offsetLeft - 40);
      viewport.scrollTo({ left, behavior: 'smooth' });
      return;
    }
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'nearest' });
    }
  };

  return (
    <section
      id="history"
      aria-labelledby="history-heading"
      className="scroll-mt-24 bg-paper text-navy border-y border-navy/12 overflow-x-clip"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 sm:pt-20 pb-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h2
              id="history-heading"
              className="font-display font-bold text-3xl sm:text-5xl leading-[1.06] tracking-[-0.025em] max-w-[22ch]"
            >
              {history.intro}
            </h2>
          </div>

          {/* Year index jump pills */}
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Jump to milestone year">
            {history.milestones.map((m, idx) => (
              <button
                key={m.year}
                type="button"
                onClick={() => scrollToMilestone(idx)}
                className={`px-2.5 py-1 rounded-[6px] text-xs font-bold tabular-nums transition-all duration-150 cursor-pointer ${
                  activeIndex === idx
                    ? 'bg-navy text-yellow shadow-[2px_2px_0_#B4182D] -translate-y-0.5'
                    : 'bg-navy/6 text-navy/70 hover:bg-navy/14 hover:text-navy'
                }`}
              >
                {m.year}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop horizontal scroll progress line */}
        <div className="hidden lg:block mt-6 h-[2px] w-full bg-navy/10 overflow-hidden" aria-hidden="true">
          <div
            ref={progressRef}
            className="h-full bg-red origin-left transition-transform duration-150 ease-out"
            style={{ transform: 'scaleX(0.06)' }}
          />
        </div>
      </div>

      {/* Pure Cursor-Edge Horizontal Track (No "Earlier" / "Later" overlay buttons) */}
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative"
      >
        <div
          ref={viewportRef}
          tabIndex={0}
          aria-label="28-year history timeline. Use left and right arrow keys or move cursor near left or right edge to scroll."
          onKeyDown={handleTrackKeyDown}
          onScroll={syncProgressAndActive}
          className="pb-16 sm:pb-24 pt-2 lg:overflow-x-auto no-scrollbar lg:cursor-grab lg:active:cursor-grabbing select-none"
        >
          <div className="group/track px-4 sm:px-6 lg:px-10 flex flex-col lg:flex-row gap-8 lg:gap-10 lg:w-max">
            {history.milestones.map((milestone, idx) => (
              <MilestoneCard
                key={milestone.year}
                milestone={milestone}
                idx={idx}
                total={history.milestones.length}
                isCurrent={activeIndex === idx}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
