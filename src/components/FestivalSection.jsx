import { useEffect, useRef, useState } from 'react';
import { CalendarBlank, Clock, MapPin, ArrowRight } from '@phosphor-icons/react';

const HIGHLIGHT_IMAGES = {
  'Jalan Makan': '/images/festival-jalan-makan.jpg',
  'Pentas Utama — Main Stage': '/images/festival-pentas.jpg',
  'Kampung Kids': '/images/festival-kids.jpg',
  'Rantau Talks': '/images/festival-talks.jpg',
  'Pasar Malam': '/images/festival-pasar-malam.jpg',
};

export default function FestivalSection({ festival, onOpenModal }) {
  const [activeHighlight, setActiveHighlight] = useState(0);
  const [activeDay, setActiveDay] = useState(0);
  const highlightPanelsRef = useRef([]);
  const dayPanelsRef = useRef([]);

  useEffect(() => {
    const cleanups = [];
    highlightPanelsRef.current.forEach((panel, idx) => {
      if (!panel) return;
      const handler = () => setActiveHighlight(idx);
      panel.addEventListener('beforematch', handler);
      cleanups.push(() => panel.removeEventListener('beforematch', handler));
    });
    dayPanelsRef.current.forEach((panel, idx) => {
      if (!panel) return;
      const handler = () => setActiveDay(idx);
      panel.addEventListener('beforematch', handler);
      cleanups.push(() => panel.removeEventListener('beforematch', handler));
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);

  const handleTabKey = (e, idx, total, setter, prefix) => {
    let target = null;
    if (e.key === 'ArrowRight') target = (idx + 1) % total;
    if (e.key === 'ArrowLeft') target = (idx - 1 + total) % total;
    if (e.key === 'Home') target = 0;
    if (e.key === 'End') target = total - 1;
    if (target !== null) {
      e.preventDefault();
      setter(target);
      document.getElementById(`${prefix}-${target}`)?.focus();
    }
  };

  return (
    <section
      id="festival"
      aria-labelledby="festival-heading"
      className="scroll-mt-24 bg-songket-dark text-paper py-20 sm:py-28 lg:py-36"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header & 2026 Last Year Stats */}
        <div className="grid lg:grid-cols-12 gap-10 items-end pb-12 border-b border-white/15">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-yellow text-navy text-xs font-bold mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-red" aria-hidden="true" />
              {festival.edition}
            </span>
            <h2
              id="festival-heading"
              className="font-display font-bold text-4xl sm:text-6xl leading-[0.98] tracking-[-0.03em] text-paper"
            >
              {festival.name}
            </h2>
            <p className="mt-4 font-display text-xl sm:text-2xl text-yellow">
              {festival.tagline}
            </p>
            <p className="mt-5 text-base sm:text-lg text-paper/80 max-w-[60ch] leading-relaxed">
              {festival.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-paper/90">
              <span className="inline-flex items-center gap-2">
                <CalendarBlank size={16} className="text-yellow" aria-hidden="true" />
                {festival.dates.display}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock size={16} className="text-yellow" aria-hidden="true" />
                {festival.hours} ({festival.dates.timezone})
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin size={16} className="text-red" weight="fill" aria-hidden="true" />
                {festival.venue}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <dl className="grid grid-cols-2 border border-white/15 divide-x divide-y divide-white/15 bg-navy-elevated/60">
              {festival.last_year.map((stat) => (
                <div key={stat.label} className="group box-interactive box-interactive-dark relative overflow-hidden p-5 bg-navy-elevated/80">
                  <svg
                    viewBox="0 0 40 40"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-2 -bottom-2 w-16 h-16 opacity-0 scale-75 rotate-12 group-hover:opacity-20 group-hover:scale-100 group-hover:rotate-0 transition-all duration-300"
                  >
                    <path d="M20 3L37 20L20 37L3 20L20 3Z" stroke="#F5C400" strokeWidth="1.8" />
                    <path d="M20 10L30 20L20 30L10 20L20 10Z" stroke="#EEFBF5" strokeWidth="1.2" />
                  </svg>
                  <dd className="relative z-10 font-display font-extrabold text-3xl sm:text-4xl text-yellow tabular-nums transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    {stat.value}
                  </dd>
                  <dt className="relative z-10 mt-1 text-xs sm:text-sm text-paper/75">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Melius-inspired Tabbed Showcase for 5 Highlights */}
        <div className="mt-14">
          <div
            role="tablist"
            aria-label="Festival Rantau 2027 highlights"
            className="no-scrollbar flex overflow-x-auto gap-2 pb-4 border-b border-white/15"
          >
            {festival.highlights.map((item, idx) => {
              const selected = activeHighlight === idx;
              return (
                <button
                  key={item.title}
                  id={`highlight-tab-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveHighlight(idx)}
                  onMouseEnter={() => setActiveHighlight(idx)}
                  onKeyDown={(e) =>
                    handleTabKey(e, idx, festival.highlights.length, setActiveHighlight, 'highlight-tab')
                  }
                  className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] text-sm font-bold transition-all duration-150 cursor-pointer ${
                    selected
                      ? 'bg-yellow text-navy shadow-[3px_3px_0_#B4182D] -translate-y-0.5'
                      : 'bg-navy-elevated text-paper/80 hover:text-paper hover:bg-white/12 hover:-translate-y-0.5'
                  }`}
                >
                  {selected && (
                    <span className="w-1.5 h-1.5 rounded-full bg-red shrink-0" aria-hidden="true" />
                  )}
                  <span>{item.title}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-8">
            {festival.highlights.map((item, idx) => {
              const selected = activeHighlight === idx;
              const imgSrc = HIGHLIGHT_IMAGES[item.title] || '/images/festival-jalan-makan.jpg';
              return (
                <div
                  key={item.title}
                  ref={(el) => {
                    highlightPanelsRef.current[idx] = el;
                  }}
                  role="tabpanel"
                  aria-labelledby={`highlight-tab-${idx}`}
                  tabIndex={selected ? 0 : undefined}
                  hidden={selected ? undefined : 'until-found'}
                >
                  <div className={`${selected ? 'panel-reveal' : ''} photo-card photo-zoom-wrap grid lg:grid-cols-12 gap-8 items-center bg-navy-elevated border border-white/12 p-4 sm:p-8`}>
                    <div className="photo-sheen relative lg:col-span-7 aspect-[16/10] overflow-hidden bg-navy rounded-[4px]">
                      <img
                        src={imgSrc}
                        alt={item.title}
                        className="doc-photo w-full h-full object-cover"
                      />
                      <div className="viewfinder-frame" aria-hidden="true" />
                    </div>
                    <div className="lg:col-span-5 space-y-4">
                      <span className="text-xs font-bold text-yellow tabular-nums">
                        0{idx + 1} / 05
                      </span>
                      <h3 className="font-display font-bold text-2xl sm:text-4xl text-paper">
                        {item.title}
                      </h3>
                      <p className="text-base sm:text-lg text-paper/80 leading-relaxed">
                        {item.body}
                      </p>
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => onOpenModal('tickets', 'Early bird')}
                          className="inline-flex items-center gap-2 text-sm font-bold text-yellow hover:underline cursor-pointer"
                        >
                          <span>Get early-bird tickets</span>
                          <ArrowRight size={16} weight="bold" className="btn-icon-right" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Programme + Architectural SVG Riverside Fields Site Plan */}
        <div className="mt-16 pt-14 border-t border-white/15 grid lg:grid-cols-12 gap-12 items-start">
          {/* Left 6 Cols: Saturday / Sunday Programme */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-paper">
                Weekend programme
              </h3>
              <div
                role="tablist"
                aria-label="Festival programme days"
                className="flex gap-1.5 bg-navy-elevated p-1 rounded-[6px] border border-white/15"
              >
                {festival.programme.map((dayObj, idx) => {
                  const selected = activeDay === idx;
                  return (
                    <button
                      key={dayObj.day}
                      id={`day-tab-${idx}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActiveDay(idx)}
                      onKeyDown={(e) =>
                        handleTabKey(e, idx, festival.programme.length, setActiveDay, 'day-tab')
                      }
                      className={`px-3.5 py-1.5 rounded-[4px] text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                        selected ? 'bg-yellow text-navy' : 'text-paper/80 hover:text-paper'
                      }`}
                    >
                      {dayObj.day}
                    </button>
                  );
                })}
              </div>
            </div>

            {festival.programme.map((dayObj, idx) => {
              const selected = activeDay === idx;
              return (
                <div
                  key={dayObj.day}
                  ref={(el) => {
                    dayPanelsRef.current[idx] = el;
                  }}
                  role="tabpanel"
                  aria-labelledby={`day-tab-${idx}`}
                  tabIndex={selected ? 0 : undefined}
                  hidden={selected ? undefined : 'until-found'}
                >
                  <ul className={`${selected ? 'panel-reveal' : ''} divide-y divide-white/15 border-y border-white/15`}>
                    {dayObj.items.map((slot) => (
                      <li
                        key={`${slot.time}-${slot.title}`}
                        className="row-interactive row-interactive-dark py-4 px-2 grid grid-cols-[68px_1fr] gap-4 items-baseline hover:bg-white/[0.04]"
                      >
                        <span className="font-display font-bold text-yellow tabular-nums text-base">
                          {slot.time}
                        </span>
                        <span className="text-sm sm:text-base text-paper/90">
                          {slot.title}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs text-paper/60">
                    All times in UK time ({festival.dates.timezone}).
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right 6 Cols: Architectural SVG Riverside Fields Placeholder Plan */}
          <div className="lg:col-span-6">
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-paper mb-2">
              Riverside Fields site plan
            </h3>
            <p className="text-sm text-paper/70 mb-5">
              Fictional venue layout illustration — select any zone box to inspect its highlight above.
            </p>

            <div className="border border-white/20 bg-navy-elevated p-4 sm:p-6">
              <svg
                viewBox="0 0 640 360"
                className="w-full h-auto"
                role="img"
                aria-label="Schematic illustration of the fictional Riverside Fields festival grounds showing Pentas Utama, Jalan Makan, Kampung Kids, Rantau Talks, Pasar Malam, and Main Gate"
              >
                {/* Field border */}
                <rect x="8" y="8" width="624" height="344" stroke="rgba(238,251,245,0.22)" strokeWidth="1" fill="#0A3D31" />
                {/* River curve along bottom */}
                <path
                  d="M8 296C150 282 280 326 420 308C520 295 585 275 632 286"
                  stroke="#F5C400"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                  fill="none"
                />
                <text x="616" y="336" textAnchor="end" fill="rgba(245,246,250,0.55)" fontSize="11" fontFamily="Public Sans, sans-serif">
                  River edge (fictional illustration)
                </text>

                {/* Connecting footpaths */}
                <path
                  d="M95 256 L220 180 L320 96 M220 180 L430 185 L525 130 M320 96 L515 110 M430 185 L475 258"
                  stroke="rgba(245,246,250,0.25)"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                  fill="none"
                />

                {/* Pentas Utama (index 1) */}
                <g
                  onClick={() => setActiveHighlight(1)}
                  onMouseEnter={() => setActiveHighlight(1)}
                  className="cursor-pointer transition-transform duration-200 hover:-translate-y-1"
                >
                  <rect
                    x="242"
                    y="34"
                    width="160"
                    height="68"
                    stroke={activeHighlight === 1 ? '#F5C400' : 'rgba(245,246,250,0.45)'}
                    strokeWidth={activeHighlight === 1 ? '2.2' : '1.2'}
                    fill={activeHighlight === 1 ? '#186A57' : '#115243'}
                  />
                  <text x="256" y="60" fill={activeHighlight === 1 ? '#F5C400' : '#EEFBF5'} fontSize="13" fontWeight="700" fontFamily="Bricolage Grotesque, sans-serif">Pentas Utama</text>
                  <text x="256" y="80" fill="#EEFBF5" fontSize="11" fontFamily="Public Sans, sans-serif">Main Stage</text>
                </g>

                {/* Jalan Makan (index 0) */}
                <g
                  onClick={() => setActiveHighlight(0)}
                  onMouseEnter={() => setActiveHighlight(0)}
                  className="cursor-pointer transition-transform duration-200 hover:-translate-y-1"
                >
                  <rect
                    x="40"
                    y="96"
                    width="166"
                    height="68"
                    stroke={activeHighlight === 0 ? '#F5C400' : 'rgba(245,246,250,0.45)'}
                    strokeWidth={activeHighlight === 0 ? '2.2' : '1.2'}
                    fill={activeHighlight === 0 ? '#186A57' : '#115243'}
                  />
                  <text x="54" y="122" fill={activeHighlight === 0 ? '#F5C400' : '#EEFBF5'} fontSize="13" fontWeight="700" fontFamily="Bricolage Grotesque, sans-serif">Jalan Makan</text>
                  <text x="54" y="142" fill="rgba(245,246,250,0.78)" fontSize="11" fontFamily="Public Sans, sans-serif">60 food stalls (13 states)</text>
                </g>

                {/* Kampung Kids (index 2) */}
                <g
                  onClick={() => setActiveHighlight(2)}
                  onMouseEnter={() => setActiveHighlight(2)}
                  className="cursor-pointer transition-transform duration-200 hover:-translate-y-1"
                >
                  <rect
                    x="444"
                    y="88"
                    width="160"
                    height="68"
                    stroke={activeHighlight === 2 ? '#F5C400' : 'rgba(245,246,250,0.45)'}
                    strokeWidth={activeHighlight === 2 ? '2.2' : '1.2'}
                    fill={activeHighlight === 2 ? '#186A57' : '#115243'}
                  />
                  <text x="458" y="114" fill={activeHighlight === 2 ? '#F5C400' : '#EEFBF5'} fontSize="13" fontWeight="700" fontFamily="Bricolage Grotesque, sans-serif">Kampung Kids</text>
                  <text x="458" y="134" fill="rgba(245,246,250,0.78)" fontSize="11" fontFamily="Public Sans, sans-serif">Wau, congkak &amp; batik</text>
                </g>

                {/* Rantau Talks (index 3) */}
                <g
                  onClick={() => setActiveHighlight(3)}
                  onMouseEnter={() => setActiveHighlight(3)}
                  className="cursor-pointer transition-transform duration-200 hover:-translate-y-1"
                >
                  <rect
                    x="172"
                    y="196"
                    width="162"
                    height="66"
                    stroke={activeHighlight === 3 ? '#F5C400' : 'rgba(245,246,250,0.45)'}
                    strokeWidth={activeHighlight === 3 ? '2.2' : '1.2'}
                    fill={activeHighlight === 3 ? '#186A57' : '#115243'}
                  />
                  <text x="186" y="222" fill={activeHighlight === 3 ? '#F5C400' : '#EEFBF5'} fontSize="13" fontWeight="700" fontFamily="Bricolage Grotesque, sans-serif">Rantau Talks</text>
                  <text x="186" y="242" fill="rgba(245,246,250,0.78)" fontSize="11" fontFamily="Public Sans, sans-serif">Careers &amp; founder tent</text>
                </g>

                {/* Pasar Malam (index 4) */}
                <g
                  onClick={() => setActiveHighlight(4)}
                  onMouseEnter={() => setActiveHighlight(4)}
                  className="cursor-pointer transition-transform duration-200 hover:-translate-y-1"
                >
                  <rect
                    x="392"
                    y="200"
                    width="172"
                    height="68"
                    stroke={activeHighlight === 4 ? '#F5C400' : '#B4182D'}
                    strokeWidth={activeHighlight === 4 ? '2.2' : '1.5'}
                    fill={activeHighlight === 4 ? '#186A57' : '#115243'}
                  />
                  <circle cx="408" cy="218" r="4" fill="#F5C400" />
                  <text x="420" y="223" fill={activeHighlight === 4 ? '#F5C400' : '#EEFBF5'} fontSize="13" fontWeight="700" fontFamily="Bricolage Grotesque, sans-serif">Pasar Malam</text>
                  <text x="406" y="244" fill="rgba(238,251,245,0.78)" fontSize="11" fontFamily="Public Sans, sans-serif">Night market from 18:00</text>
                </g>

                {/* Main Gate */}
                <rect x="34" y="246" width="112" height="34" rx="4" fill="#F5C400" />
                <text x="90" y="267" textAnchor="middle" fill="#0A3D31" fontSize="11.5" fontWeight="700" fontFamily="Public Sans, sans-serif">Main Gate</text>
              </svg>
            </div>
          </div>
        </div>

        {/* Tickets Ruled Ledger */}
        <div id="tickets" className="mt-16 pt-14 border-t border-white/15">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <h3 className="font-display font-bold text-2xl sm:text-4xl text-paper">
                Tickets &amp; getting involved
              </h3>
              <p className="mt-2 text-sm sm:text-base text-paper/75">
                {festival.dates.display} · {festival.venue}
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                id="volunteer"
                onClick={() => onOpenModal('volunteer', 'Festival Rantau 2027')}
                className="btn-tactile-outline-dark px-4 py-2 rounded-[6px] border border-paper/30 text-paper text-sm font-semibold hover:border-yellow hover:text-yellow cursor-pointer"
              >
                {festival.ctas[1].label}
              </button>
              <button
                type="button"
                id="stalls"
                onClick={() => onOpenModal('stalls')}
                className="btn-tactile-outline-dark px-4 py-2 rounded-[6px] border border-paper/30 text-paper text-sm font-semibold hover:border-yellow hover:text-yellow cursor-pointer"
              >
                {festival.ctas[2].label}
              </button>
            </div>
          </div>

          <div className="divide-y divide-white/15 border-y border-white/15">
            {festival.tickets.map((tier, idx) => (
              <div
                key={tier.type}
                className="group row-interactive row-interactive-dark py-5 px-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/[0.04]"
              >
                <div className="flex items-center gap-3">
                  {idx === 0 && (
                    <span className="w-2 h-2 rounded-full bg-yellow shrink-0" aria-hidden="true" />
                  )}
                  <span className="font-display font-bold text-lg sm:text-xl text-paper">
                    {tier.type}
                  </span>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-6">
                  <span className="font-display font-extrabold text-2xl sm:text-3xl text-yellow tabular-nums transition-transform duration-200 group-hover:-translate-y-0.5">
                    {tier.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenModal('tickets', tier.type)}
                    className={`px-4 py-2 rounded-[6px] text-sm font-bold cursor-pointer ${
                      idx === 0
                        ? 'btn-tactile-yellow bg-yellow text-navy hover:bg-yellow/95'
                        : 'btn-tactile-outline-dark border border-paper/30 text-paper hover:border-yellow hover:text-yellow'
                    }`}
                  >
                    {idx === 0 ? festival.ctas[0].label : 'Select pass'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
