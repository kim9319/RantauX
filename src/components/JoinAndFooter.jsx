import { ArrowUpRight } from '@phosphor-icons/react';
import WauLogo from './WauLogo';

const INVOLVED_PHOTOS = {
  'Become a member': '/images/history-2026.jpg',
  Volunteer: '/images/hero-festival.jpg',
  'Affiliate your association': '/images/history-2001.jpg',
  'Partner with us': '/images/festival-pasar-malam.jpg',
};

const MODAL_MAP = {
  'Become a member': { mode: 'join', preset: '' },
  Volunteer: { mode: 'volunteer', preset: 'Festival Rantau 2027' },
  'Affiliate your association': { mode: 'volunteer', preset: 'Affiliate' },
  'Partner with us': { mode: 'volunteer', preset: 'Partner' },
};

export default function JoinAndFooter({
  optionalExtras,
  contact,
  footer,
  onOpenModal,
}) {
  return (
    <>
      {/* 7. Join & Community Voices (Off-White Architectural Grid) */}
      <section
        id="join"
        aria-labelledby="join-heading"
        className="scroll-mt-24 bg-songket-dots text-navy py-20 sm:py-28 lg:py-32 border-t border-navy/12"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-12 items-end mb-14">
            <div className="lg:col-span-7">
              <h2
                id="join-heading"
                className="font-display font-bold text-3xl sm:text-5xl leading-[1.06] tracking-[-0.025em]"
              >
                Get involved with Rantau UK
              </h2>
              <p className="mt-4 text-base sm:text-lg text-navy/75 max-w-[54ch]">
                Everything we do is run by volunteers, and everyone with a connection to Malaysia is welcome.
              </p>
            </div>
          </div>

          {/* Hairline-ruled 2x2 architectural grid */}
          <div className="grid md:grid-cols-2 border border-navy/15 bg-paper divide-y md:divide-y-0 md:divide-x divide-navy/15">
            {optionalExtras.get_involved.map((item, idx) => {
              const target = MODAL_MAP[item.title] || { mode: 'join', preset: '' };
              const previewImg = INVOLVED_PHOTOS[item.title] || '/images/hero-festival.jpg';
              return (
                <div
                  key={item.title}
                  className={`group photo-card box-interactive relative overflow-hidden p-7 sm:p-10 bg-paper flex flex-col justify-between gap-6 ${
                    idx >= 2 ? 'md:border-t md:border-navy/15' : ''
                  }`}
                >
                  {/* Hover-revealed documentary photo thumbnail in right corner */}
                  <div
                    className="pointer-events-none hidden sm:block absolute top-5 right-5 w-36 h-28 overflow-hidden rounded-[4px] border border-navy/25 shadow-[4px_4px_0_#F5C400] z-10 opacity-0 translate-x-4 scale-95 group-hover:opacity-100 group-hover:translate-x-0 group-hover:scale-100 group-focus-within:opacity-100 group-focus-within:translate-x-0 group-focus-within:scale-100 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    aria-hidden="true"
                  >
                    <img
                      src={previewImg}
                      alt=""
                      className="doc-photo w-full h-full object-cover"
                    />
                  </div>

                  <div className="relative z-20 sm:max-w-[68%]">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="font-display font-bold text-xs tabular-nums text-navy/50 transition-colors group-hover:text-red">
                        0{idx + 1}
                      </span>
                      <span
                        className={`w-2 h-2 rounded-full transition-transform duration-200 group-hover:scale-150 ${
                          idx === 0 ? 'bg-red' : 'bg-navy/20 group-hover:bg-red'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-display font-bold text-2xl text-navy transition-transform duration-200 group-hover:translate-x-1">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-base text-navy/75 leading-relaxed">
                      {item.body}
                    </p>
                  </div>

                  <div className="relative z-20">
                    <button
                      type="button"
                      onClick={() => onOpenModal(target.mode, target.preset)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-[6px] text-sm font-bold cursor-pointer ${
                        idx === 0
                          ? 'btn-tactile-navy bg-navy text-yellow hover:bg-navy/95'
                          : 'btn-tactile-outline-light border border-navy/25 text-navy hover:bg-navy hover:text-paper'
                      }`}
                    >
                      <span>{item.title}</span>
                      <ArrowUpRight size={16} weight="bold" className="btn-icon-diag" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Two Documentary Voices */}
          <div className="mt-16 grid md:grid-cols-2 gap-10 pt-14 border-t border-navy/15">
            {optionalExtras.testimonials.map((t) => (
              <figure key={t.name} className="group pl-5 border-l-2 border-red transition-all duration-200 hover:pl-6">
                <blockquote className="font-display font-medium text-xl sm:text-2xl text-navy leading-snug">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-4 text-sm font-medium text-navy/70">
                  {t.name} · {t.context}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Watermark Depth Footer (Inspired by Melius) */}
      <footer
        id="contact"
        className="relative bg-navy text-paper overflow-hidden pt-16 sm:pt-24 pb-12"
      >
        {/* Oversized Subtle Background Watermark */}
        <div
          className="pointer-events-none select-none max-w-[1440px] mx-auto px-4 flex items-center justify-center opacity-[0.06] -mb-8 sm:-mb-16"
          aria-hidden="true"
        >
          <span className="font-display font-extrabold text-[15vw] sm:text-[13vw] leading-none tracking-[-0.04em] whitespace-nowrap">
            RANTAU UK
          </span>
        </div>

        {/* Elevated Navy Surface Card */}
        <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="bg-navy-elevated border border-white/15 rounded-[12px] p-6 sm:p-10 lg:p-12">
            <div className="grid md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
              {/* Brand & Demo Label */}
              <div className="md:col-span-4 space-y-4">
                <div className="flex items-center gap-3">
                  <WauLogo className="w-9 h-9" />
                  <div>
                    <div className="font-display font-bold text-xl text-paper">
                      Rantau UK
                    </div>
                    <div className="text-xs text-paper/65">
                      Malaysian Diaspora Network UK
                    </div>
                  </div>
                </div>
                <p className="text-sm text-paper/75 leading-relaxed max-w-[34ch]">
                  Demo content — fictional organisation created for the WEB &apos;26 hackathon.
                </p>
              </div>

              {/* Contact Info */}
              <div className="md:col-span-4 space-y-3 text-sm">
                <h2 className="font-display font-bold text-base text-yellow">
                  Contact (sample details)
                </h2>
                <p className="text-paper/85">{contact.email}</p>
                <p className="text-paper/85">{contact.festival_email}</p>
                <p className="text-paper/85">{contact.helpline}</p>
                <p className="text-paper/70">{contact.address}</p>
              </div>

              {/* Social Links (# only per _rules) */}
              <div className="md:col-span-4 space-y-3 text-sm">
                <h2 className="font-display font-bold text-base text-yellow">
                  Social channels (demo)
                </h2>
                <ul className="space-y-2 text-paper/85">
                  <li>
                    <a href="#" className="hover:text-yellow transition-colors">
                      Instagram: {contact.social.instagram}
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-yellow transition-colors">
                      TikTok: {contact.social.tiktok}
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-yellow transition-colors">
                      Facebook: {contact.social.facebook}
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-yellow transition-colors">
                      LinkedIn: {contact.social.linkedin}
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm text-paper/70">
              <p>{footer.text}</p>
              <div className="flex flex-wrap gap-5 shrink-0">
                <a href="#about" className="hover:text-yellow transition-colors">About</a>
                <a href="#history" className="hover:text-yellow transition-colors">History</a>
                <a href="#committee" className="hover:text-yellow transition-colors">Committee</a>
                <a href="#festival" className="hover:text-yellow transition-colors">Festival 2027</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
