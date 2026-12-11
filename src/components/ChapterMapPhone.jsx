import { useState } from 'react';
import {
  MapPin,
  Plus,
  Minus,
  Crosshair,
  NavigationArrow,
  UsersThree,
  X,
} from '@phosphor-icons/react';

/*
 * Map coordinates use a simple equirectangular projection of Great Britain:
 *   x = (lon + 6.5) * 36,  y = (59 - lat) * 60
 */
const CHAPTERS = {
  'London & South East': {
    x: 229.7, y: 450, label: 'London', km: null,
    photo: '/images/region-london.jpg', caption: 'Tower Bridge, London',
  },
  Midlands: {
    x: 165.6, y: 391.2, label: 'Birmingham', km: 163,
    photo: '/images/region-midlands.jpg', caption: 'Gas Street Basin, Birmingham',
  },
  'North West': {
    x: 153.4, y: 331.2, label: 'Manchester', km: 262,
    photo: '/images/region-northwest.jpg', caption: 'Northern Quarter, Manchester',
  },
  'Yorkshire & North East': {
    x: 178.2, y: 312, label: 'Leeds / York', km: 272,
    photo: '/images/region-yorkshire.jpg', caption: 'The Shambles, York',
  },
  Scotland: {
    x: 99, y: 186, label: 'Glasgow / Aberdeen', km: 555,
    photo: '/images/region-scotland.jpg', caption: 'Edinburgh Castle',
  },
  Wales: {
    x: 119.5, y: 451.2, label: 'Cardiff', km: 211,
    photo: '/images/region-wales.jpg', caption: 'Pierhead Building, Cardiff Bay',
  },
  'South West': {
    x: 140.8, y: 453, label: 'Bristol / Plymouth', km: 171,
    photo: '/images/region-southwest.jpg', caption: 'Clifton Suspension Bridge, Bristol',
  },
};

const HQ = CHAPTERS['London & South East'];

// Wide viewBox so the map always fills the landscape phone screen ("slice").
const VB = { x: -545, y: 0, w: 1400, h: 560 };
const CENTER = { x: VB.x + VB.w / 2, y: VB.h / 2 };
const ZOOM = 3.4;
const OVERVIEW = 0.94;

// Screen rectangle inside /images/hand-phone.png (percent of image box)
const SCREEN = { left: 1.49, top: 12.36, width: 72.12, height: 55.63 };

function mapTransform(chapter) {
  if (!chapter) {
    const s = OVERVIEW;
    return { s, tx: CENTER.x - s * 155, ty: CENTER.y - s * 282 };
  }
  const pt = CHAPTERS[chapter];
  return { s: ZOOM, tx: CENTER.x - ZOOM * pt.x, ty: CENTER.y - ZOOM * pt.y };
}

export default function ChapterMapPhone({ chapters }) {
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(null);
  const active = hovered ?? selected;
  const { s, tx, ty } = mapTransform(active);
  const info = active ? CHAPTERS[active] : null;
  const index = active ? chapters.indexOf(active) + 1 : 0;
  const ease = 'transform 900ms cubic-bezier(0.22, 1, 0.36, 1)';

  return (
    <div className="mt-20 pt-12 border-t border-navy/15 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
      {/* Location list */}
      <div className="lg:col-span-4">
        <h3 className="font-display font-bold text-2xl sm:text-3xl text-navy mb-2">
          Seven regional chapters
        </h3>
        <p className="text-sm sm:text-base text-navy/70 mb-6 max-w-[42ch]">
          Campus societies and local associations linked from Aberdeen to Plymouth. Hover or
          select a chapter to fly there on the map.
        </p>

        <ul
          className="divide-y divide-navy/12 border-y border-navy/12"
          onMouseLeave={() => setHovered(null)}
        >
          {chapters.map((chapter, i) => {
            const isActive = active === chapter;
            return (
              <li key={chapter}>
                <button
                  type="button"
                  onMouseEnter={() => setHovered(chapter)}
                  onFocus={() => setHovered(chapter)}
                  onBlur={() => setHovered(null)}
                  onClick={() => setSelected(selected === chapter ? null : chapter)}
                  aria-pressed={selected === chapter}
                  className={`w-full flex items-center justify-between gap-3 py-3 px-3 text-left text-sm sm:text-base transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-navy text-paper font-semibold translate-x-1 shadow-[3px_3px_0_#F5C400]'
                      : 'text-navy hover:bg-navy/6'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`font-display text-xs tabular-nums ${
                        isActive ? 'text-yellow' : 'text-navy/40'
                      }`}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{chapter}</span>
                  </span>
                  <span
                    className={`text-xs text-right ${
                      isActive ? 'text-yellow font-semibold' : 'text-navy/55'
                    }`}
                  >
                    {CHAPTERS[chapter]?.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-3 text-[11px] text-navy/45">
          York, Edinburgh, Cardiff &amp; Bristol photos: Wikimedia Commons (CC BY-SA).
        </p>
      </div>

      {/* Hand holding phone */}
      <div className="lg:col-span-8">
        <div
          className="relative w-full max-w-[860px] mx-auto lg:mr-[-4%] aspect-[1076/631] select-none"
          role="img"
          aria-label={
            info
              ? `Phone map zoomed into ${active}, hub city ${info.label}`
              : 'Phone map showing all seven Rantau UK chapters across Great Britain'
          }
        >
          {/* Screen content (sits underneath the transparent screen of the photo) */}
          <div
            className="absolute overflow-hidden bg-[#0c141d] rounded-[4.5%/9%]"
            style={{
              left: `${SCREEN.left}%`,
              top: `${SCREEN.top}%`,
              width: `${SCREEN.width}%`,
              height: `${SCREEN.height}%`,
              containerType: 'inline-size',
            }}
          >
            <svg
              viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`}
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 w-full h-full"
              aria-hidden="true"
            >
              <rect x={VB.x} y={VB.y} width={VB.w} height={VB.h} fill="#0c141d" />

              <g
                style={{
                  transform: `translate(${tx}px, ${ty}px) scale(${s})`,
                  transformOrigin: '0 0',
                  transition: ease,
                }}
              >
                <image
                  href="/images/uk-map.jpg"
                  x="-400"
                  y="-150"
                  width="1000"
                  height="850"
                  preserveAspectRatio="none"
                />

                {/* Network lines from HQ */}
                {Object.entries(CHAPTERS).map(([name, pt]) => (
                  <line
                    key={`l-${name}`}
                    x1={HQ.x} y1={HQ.y} x2={pt.x} y2={pt.y}
                    stroke={active === name ? '#F5C400' : 'rgba(255,255,255,0.22)'}
                    strokeWidth={active === name ? 2.5 : 1}
                    strokeDasharray={active === name ? '6 5' : '3 4'}
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    className={active === name ? 'route-dash' : undefined}
                  />
                ))}

                {/* Pins (counter-scaled so they stay the same size when zoomed) */}
                {Object.entries(CHAPTERS).map(([name, pt]) => {
                  const isActive = active === name;
                  return (
                    <g key={name} transform={`translate(${pt.x} ${pt.y})`}>
                      <g style={{ transform: `scale(${1 / s})`, transition: ease }}>
                        {isActive && <circle r="16" fill="#F5C400" className="pin-pulse" />}
                        <circle
                          r={isActive ? 8 : 5.5}
                          fill={isActive ? '#B4182D' : '#EEFBF5'}
                          stroke={isActive ? '#EEFBF5' : '#B4182D'}
                          strokeWidth="2.5"
                        />
                        {!active && (
                          <text
                            x="9" y="4"
                            fill="rgba(245,246,250,0.85)"
                            fontSize="11"
                            fontWeight="600"
                            style={{ paintOrder: 'stroke' }}
                            stroke="#0c141d"
                            strokeWidth="3"
                          >
                            {pt.label.split(' / ')[0]}
                          </text>
                        )}
                      </g>
                    </g>
                  );
                })}
              </g>
            </svg>

            {/* Vignette & top scrim for readability over satellite map */}
            <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_bottom,rgba(5,10,20,0.5)_0%,transparent_28%),radial-gradient(ellipse_at_center,transparent_50%,rgba(5,10,20,0.55)_100%)]" />

            {/* Status bar / title */}
            <div className="absolute top-[6%] left-[4%] text-paper pointer-events-none">
              <p className="font-display font-semibold leading-tight" style={{ fontSize: '3.4cqw' }}>
                {info ? info.label : 'Chapters near you'}
              </p>
              <p className="text-paper/70" style={{ fontSize: '1.7cqw' }}>
                {info ? `Chapter ${String(index).padStart(2, '0')} of 07` : '7 regions · 42 associations'}
              </p>
            </div>
            <p
              className="absolute top-[6%] right-[4%] text-paper font-semibold tabular-nums pointer-events-none"
              style={{ fontSize: '1.9cqw' }}
            >
              9:41
            </p>

            {/* Map controls */}
            <div className="absolute right-[3.5%] top-1/2 -translate-y-1/2 flex flex-col gap-[1.2cqw]">
              {[
                { Icon: Plus, label: 'Zoom in', onClick: () => setSelected(active ?? chapters[0]) },
                { Icon: Minus, label: 'Zoom out', onClick: () => { setSelected(null); setHovered(null); } },
                { Icon: Crosshair, label: 'Show all chapters', onClick: () => { setSelected(null); setHovered(null); } },
              ].map(({ Icon, label, onClick }) => (
                <button
                  key={label}
                  type="button"
                  onClick={onClick}
                  aria-label={label}
                  className="grid place-items-center rounded-full bg-white/15 backdrop-blur-md text-paper border border-white/20 hover:bg-white/25 transition-colors cursor-pointer"
                  style={{ width: '4.6cqw', height: '4.6cqw' }}
                >
                  <Icon style={{ width: '2.2cqw', height: '2.2cqw' }} weight="bold" />
                </button>
              ))}
            </div>

            {/* Photo card next to the pin */}
            {Object.entries(CHAPTERS).map(([name, pt]) => (
              <figure
                key={`photo-${name}`}
                className={`absolute pointer-events-none transition-all duration-500 ${
                  active === name ? 'opacity-100 delay-200' : 'opacity-0'
                }`}
                style={{
                  left: '50%',
                  top: '50%',
                  width: '16.5cqw',
                  transform: `translate(-122%, -72%) rotate(-6deg) ${active === name ? 'scale(1)' : 'scale(0.75)'}`,
                  transformOrigin: 'bottom right',
                }}
              >
                <div className="bg-paper p-[0.7cqw] pb-[2.6cqw] rounded-[1.4cqw] shadow-[0_1.5cqw_3cqw_rgba(0,0,0,0.45)]">
                  <img
                    src={pt.photo}
                    alt=""
                    loading="lazy"
                    className="w-full aspect-square object-cover rounded-[1cqw]"
                  />
                  <figcaption
                    className="absolute bottom-[0.6cqw] left-[1cqw] right-[1cqw] text-navy font-semibold truncate"
                    style={{ fontSize: '1.2cqw' }}
                  >
                    {pt.caption}
                  </figcaption>
                </div>
              </figure>
            ))}

            {/* Info card */}
            <div
              className={`absolute bg-paper/95 backdrop-blur-md text-navy shadow-[0_1.5cqw_3cqw_rgba(0,0,0,0.4)] transition-all duration-500 ${
                info ? 'opacity-100 delay-300' : 'opacity-0 pointer-events-none'
              }`}
              style={{
                left: '50%',
                top: '50%',
                width: '36cqw',
                padding: '2cqw 2.2cqw',
                borderRadius: '2.6cqw',
                transform: `translate(14%, ${info ? '-112%' : '-95%'})`,
              }}
            >
              <div className="flex items-start justify-between gap-[1cqw]">
                <p className="font-display font-bold leading-tight" style={{ fontSize: '2.4cqw' }}>
                  #{String(index).padStart(2, '0')} {active}
                </p>
                <span
                  className="shrink-0 inline-flex items-center gap-[0.5cqw] rounded-full bg-navy/8 font-medium"
                  style={{ fontSize: '1.3cqw', padding: '0.4cqw 1cqw' }}
                >
                  <span className="rounded-full bg-yellow" style={{ width: '0.8cqw', height: '0.8cqw' }} />
                  Active
                </span>
              </div>
              <div className="flex items-end justify-between mt-[1.4cqw]">
                <div>
                  <p className="text-navy/55" style={{ fontSize: '1.3cqw' }}>Hub city</p>
                  <p
                    className="inline-flex items-center gap-[0.6cqw] mt-[0.4cqw] rounded-full bg-yellow font-semibold whitespace-nowrap"
                    style={{ fontSize: '1.5cqw', padding: '0.4cqw 1.1cqw' }}
                  >
                    <UsersThree style={{ width: '1.7cqw', height: '1.7cqw' }} weight="bold" />
                    {info?.label}
                  </p>
                </div>
                <p className="text-navy/70 font-medium text-right whitespace-nowrap" style={{ fontSize: '1.4cqw' }}>
                  {info?.km ? `${info.km} km from HQ` : 'Network HQ'}
                </p>
              </div>
            </div>

            {/* Close button under the info card */}
            {info && selected && (
              <button
                type="button"
                onClick={() => { setSelected(null); setHovered(null); }}
                aria-label="Close chapter"
                className="absolute grid place-items-center rounded-full bg-white/15 backdrop-blur-md text-paper border border-white/20 cursor-pointer"
                style={{ left: '50%', top: '50%', width: '4.4cqw', height: '4.4cqw', transform: 'translate(260%, 40%)' }}
              >
                <X style={{ width: '2cqw', height: '2cqw' }} weight="bold" />
              </button>
            )}

            {/* Bottom pill */}
            <p
              className="absolute bottom-[6%] left-[4%] inline-flex items-center gap-[0.8cqw] rounded-full bg-white/15 backdrop-blur-md text-paper border border-white/20 pointer-events-none"
              style={{ fontSize: '1.6cqw', padding: '0.7cqw 1.5cqw' }}
            >
              {info ? (
                <NavigationArrow style={{ width: '1.9cqw', height: '1.9cqw' }} weight="fill" />
              ) : (
                <MapPin style={{ width: '1.9cqw', height: '1.9cqw' }} weight="fill" />
              )}
              {info ? info.caption : 'Aberdeen → Plymouth'}
            </p>
          </div>

          {/* Hand + phone photo with transparent screen, layered on top */}
          <img
            src="/images/hand-phone.png"
            alt=""
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{
              maskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
            }}
            draggable="false"
          />
        </div>
      </div>
    </div>
  );
}
