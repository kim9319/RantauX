import { LinkSimple, HandHeart, Sparkle, Plant } from '@phosphor-icons/react';

const COMMITMENT_ICONS = [LinkSimple, HandHeart, Sparkle, Plant];

export default function VisionSection({ visionMission }) {
  return (
    <section
      id="vision"
      aria-labelledby="vision-heading"
      className="scroll-mt-24 bg-songket-dots text-navy py-24 sm:py-32 lg:py-40"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Centred Typographic Statement */}
        <div className="text-center max-w-[48rem] mx-auto">
          <h2
            id="vision-heading"
            className="font-display font-bold text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] tracking-[-0.025em] text-navy"
          >
            “{visionMission.vision}”
          </h2>
          <p className="mt-7 text-lg sm:text-xl text-navy/75 max-w-[52ch] mx-auto leading-relaxed">
            {visionMission.mission}
          </p>
        </div>

        {/* Plain Ruled Editorial Commitments List (no rounded card grid) */}
        <div className="mt-20 border-t border-navy/15">
          {visionMission.commitments.map((item, idx) => {
            const Icon = COMMITMENT_ICONS[idx % COMMITMENT_ICONS.length];
            return (
              <div
                key={item.title}
                className="group row-interactive py-6 sm:py-7 px-2 border-b border-navy/15 grid sm:grid-cols-12 gap-3 sm:gap-8 items-baseline hover:bg-navy/[0.03]"
              >
                <div className="sm:col-span-4 flex items-center gap-3">
                  <Icon
                    size={22}
                    weight="regular"
                    className="text-navy shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6 group-hover:text-red"
                    aria-hidden="true"
                  />
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-navy transition-colors group-hover:text-red">
                    {item.title}
                  </h3>
                </div>
                <p className="sm:col-span-8 text-base sm:text-lg text-navy/78">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>

        {/* Three Values Separated by Vertical Hairlines */}
        <div className="mt-16 grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-navy/15 border border-navy/15 bg-paper">
          {visionMission.values.map((val) => (
            <div key={val.name} className="group box-interactive relative overflow-hidden p-6 sm:p-8 bg-paper">
              <svg
                viewBox="0 0 40 40"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -bottom-2 w-16 h-16 opacity-0 scale-75 -rotate-12 group-hover:opacity-15 group-hover:scale-100 group-hover:rotate-0 transition-all duration-300"
              >
                <path d="M20 3L37 20L20 37L3 20L20 3Z" stroke="#0A3D31" strokeWidth="1.8" />
                <circle cx="20" cy="20" r="3" fill="#B4182D" />
              </svg>
              <div className="relative z-10 flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-red shrink-0 transition-transform duration-200 group-hover:scale-150" aria-hidden="true" />
                <h3 className="font-display font-bold text-xl text-navy transition-transform duration-200 group-hover:translate-x-1">{val.name}</h3>
              </div>
              <p className="relative z-10 text-sm sm:text-base text-navy/75 leading-relaxed">
                {val.meaning}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
