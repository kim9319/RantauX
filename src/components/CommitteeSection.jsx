import { useState } from 'react';
import { CaretDown } from '@phosphor-icons/react';

const PORTRAIT_SLUGS = {
  'Haris Iskandar': 'haris',
  'Tan Mei Ling': 'meiling',
  'Kavitha Ramasamy': 'kavitha',
  'Adam Zulkifli': 'adam',
  'Siti Hajar Kamal': 'sitihajar',
  'Daniel Wong Jun Hao': 'daniel',
  'Arvin Raj Selvam': 'arvin',
  'Jessica Anak Linggi': 'jessica',
};

export default function CommitteeSection({ committee }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleDesktopKeyDown = (e, idx) => {
    const total = committee.members.length;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (idx + 1) % total;
      setActiveIndex(next);
      document.getElementById(`committee-panel-btn-${next}`)?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (idx - 1 + total) % total;
      setActiveIndex(prev);
      document.getElementById(`committee-panel-btn-${prev}`)?.focus();
    }
  };

  return (
    <section
      id="committee"
      aria-labelledby="committee-heading"
      className="scroll-mt-24 bg-paper text-navy py-20 sm:py-28 border-t border-navy/12"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-12">
          <div>
            <h2
              id="committee-heading"
              className="font-display font-bold text-3xl sm:text-5xl leading-[1.06] tracking-[-0.025em]"
            >
              Committee {committee.term}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-navy/75 max-w-[56ch]">
              {committee.intro}
            </p>
          </div>
          <p className="text-sm font-medium text-navy/65">
            Select any panel to read their story
          </p>
        </div>

        {/* Desktop Expanding Horizontal Panels */}
        <div
          className="hidden lg:flex h-[500px] border border-navy/15 bg-navy/5 overflow-hidden"
          role="region"
          aria-label="Committee members expanding panels"
        >
          {committee.members.map((member, idx) => {
            const isOpen = activeIndex === idx;
            const slug = PORTRAIT_SLUGS[member.name] || 'haris';

            return (
              <div
                key={member.name}
                style={{ flex: isOpen ? '4.4 1 0%' : '0.72 1 0%' }}
                className={`relative border-r last:border-r-0 border-navy/15 transition-[flex-grow,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden ${
                  isOpen ? 'bg-navy text-paper' : 'bg-paper text-navy hover:bg-navy/[0.04]'
                }`}
              >
                {!isOpen ? (
                  <button
                    id={`committee-panel-btn-${idx}`}
                    type="button"
                    aria-expanded="false"
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => handleDesktopKeyDown(e, idx)}
                    className="group/slat relative w-full h-full flex flex-col items-center justify-between py-6 px-2 cursor-pointer text-center overflow-hidden"
                  >
                    {/* Hover-revealed portrait preview behind collapsed slat */}
                    <img
                      src={`/images/committee-${slug}.jpg`}
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 w-full h-full object-cover object-top opacity-0 scale-110 group-hover/slat:opacity-25 group-hover/slat:scale-100 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />
                    <span className="relative z-10 font-display font-bold text-xs tabular-nums text-navy/55 transition-colors group-hover/slat:text-red">
                      0{idx + 1}
                    </span>
                    <span
                      className="relative z-10 font-display font-bold text-base tracking-tight whitespace-nowrap transition-transform duration-200 group-hover/slat:-translate-y-1.5"
                      style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                    >
                      {member.name}
                    </span>
                    <span className="relative z-10 w-2 h-2 rounded-full bg-navy/20 transition-all duration-200 group-hover/slat:bg-red group-hover/slat:scale-125" aria-hidden="true" />
                  </button>
                ) : (
                  <div className="panel-reveal photo-card photo-zoom-wrap w-full h-full grid grid-cols-12">
                    <div className="photo-sheen relative col-span-5 h-full overflow-hidden bg-navy-elevated">
                      <img
                        src={`/images/committee-${slug}.jpg`}
                        alt={`${member.name}, ${member.role}`}
                        className="doc-photo w-full h-full object-cover object-top"
                      />
                      <div className="viewfinder-frame" aria-hidden="true" />
                    </div>
                    <div className="col-span-7 p-8 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-4 mb-5">
                          <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-[6px] bg-yellow text-navy text-xs font-bold">
                            <span className="w-1.5 h-1.5 rounded-full bg-red" aria-hidden="true" />
                            {member.role}
                          </span>
                          <button
                            id={`committee-panel-btn-${idx}`}
                            type="button"
                            aria-expanded="true"
                            onKeyDown={(e) => handleDesktopKeyDown(e, idx)}
                            className="text-xs font-bold text-paper/60 tabular-nums focus-visible:outline-yellow"
                          >
                            0{idx + 1} / 08
                          </button>
                        </div>

                        <h3 className="font-display font-bold text-3xl text-paper">
                          {member.name}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-yellow">
                          {member.hometown} → {member.uk_base}
                        </p>
                        <p className="mt-5 text-base text-paper/85 leading-relaxed">
                          {member.bio}
                        </p>
                      </div>

                      <blockquote className="pt-5 border-t border-white/15 font-display text-lg text-paper italic">
                        “{member.quote}”
                      </blockquote>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile & Tablet Expanding Accordion */}
        <div className="lg:hidden divide-y divide-navy/15 border-y border-navy/15">
          {committee.members.map((member, idx) => {
            const isOpen = activeIndex === idx;
            const slug = PORTRAIT_SLUGS[member.name] || 'haris';

            return (
              <div key={member.name} className="py-1">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setActiveIndex(isOpen ? -1 : idx)}
                  className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div>
                    <div className="font-display font-bold text-lg text-navy">
                      {member.name}
                    </div>
                    <div className="text-sm text-navy/70">
                      {member.role} · {member.hometown} → {member.uk_base}
                    </div>
                  </div>
                  <CaretDown
                    size={18}
                    weight="bold"
                    className={`shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-red' : 'text-navy/60'}`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="pb-5 grid sm:grid-cols-12 gap-4 items-start">
                    <div className="sm:col-span-4 aspect-[3/4] max-w-[200px] overflow-hidden bg-navy/10">
                      <img
                        src={`/images/committee-${slug}.jpg`}
                        alt={`${member.name}, ${member.role}`}
                        className="doc-photo w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="sm:col-span-8">
                      <p className="text-sm sm:text-base text-navy/85 leading-relaxed">
                        {member.bio}
                      </p>
                      <blockquote className="mt-3 pl-3 border-l-2 border-yellow font-display text-base text-navy italic">
                        “{member.quote}”
                      </blockquote>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
