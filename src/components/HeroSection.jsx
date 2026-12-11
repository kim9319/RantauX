import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from '@phosphor-icons/react';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ about, onOpenModal }) {
  const sectionRef = useRef(null);
  const mediaRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (!mediaRef.current || !sectionRef.current) return;
      gsap.to(mediaRef.current, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-headline"
      className="relative bg-navy text-paper overflow-hidden min-h-[82vh] lg:min-h-[88vh] flex items-end"
    >
      {/* Full-bleed Documentary Media Layer (Parallax ONLY on background photo) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img
          ref={mediaRef}
          src="/images/hero-festival.jpg"
          alt="Outdoor summer Malaysian community gathering in a London park with food tents and visitors"
          className="doc-photo w-full h-[118%] -top-[9%] relative object-cover object-center opacity-65"
        />
        {/* Crisp tonal dark scrim for effortless headline legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,61,49,0.42) 0%, rgba(10,61,49,0.62) 48%, rgba(10,61,49,0.94) 100%)',
          }}
        />
        {/* Subtle songket geometric corner rule */}
        <svg
          className="hero-diamond-float absolute top-6 right-6 w-36 h-36 opacity-25 hidden md:block"
          viewBox="0 0 140 140"
          fill="none"
          aria-hidden="true"
        >
          <path d="M70 10L130 70L70 130L10 70L70 10Z" stroke="#EEFBF5" strokeWidth="1" />
          <path d="M70 28L112 70L70 112L28 70L70 28Z" stroke="#F5C400" strokeWidth="1" />
          <circle cx="70" cy="70" r="3" fill="#B4182D" />
        </svg>
      </div>

      {/* Editorial Foreground */}
      <div className="relative z-10 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-10 pt-24 pb-12 sm:pb-16 lg:pb-20">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="text-sm sm:text-base text-yellow font-medium mb-4">
              {about.full_name} · Founded {about.founded} in London
            </p>
            <h1
              id="hero-headline"
              className="font-display font-bold text-[clamp(2.6rem,6.6vw,5.4rem)] leading-[0.98] tracking-[-0.03em] text-paper max-w-[14ch]"
            >
              {about.tagline}
            </h1>
            <p className="mt-6 text-base sm:text-lg text-paper/85 max-w-[54ch] leading-relaxed">
              {about.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={about.hero_cta_primary.href}
                className="btn-tactile-yellow inline-flex items-center gap-2 px-5 py-3 rounded-[6px] bg-yellow text-navy font-bold text-sm sm:text-base hover:bg-yellow/95"
              >
                <span>{about.hero_cta_primary.label}</span>
                <ArrowRight size={18} weight="bold" className="btn-icon-right" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onOpenModal('join')}
                className="btn-tactile-outline-dark inline-flex items-center justify-center px-5 py-3 rounded-[6px] border border-paper/35 text-paper font-semibold text-sm sm:text-base hover:border-yellow hover:text-yellow cursor-pointer"
              >
                {about.hero_cta_secondary.label}
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-8 pt-4 lg:pt-0 border-t border-white/15 lg:border-t-0">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
              <div>
                <dt className="text-paper/60">Based in</dt>
                <dd className="font-semibold text-paper mt-0.5">{about.based_in}</dd>
              </div>
              <div>
                <dt className="text-paper/60">Malay name</dt>
                <dd className="font-semibold text-paper mt-0.5">{about.full_name_malay}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
