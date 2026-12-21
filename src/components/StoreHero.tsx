import { useEffect, useState } from 'react';
import { Gift, ShieldCheck, Smartphone, Truck, Play } from 'lucide-react';
import { HERO_SLIDES } from '../data/storeData';
import { AssetImage } from './AssetImage';

interface StoreHeroProps {
  onOpenFilm: () => void;
}

export function StoreHero({ onOpenFilm }: StoreHeroProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  const slide = HERO_SLIDES[activeSlide];

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6800);
    return () => window.clearInterval(timer);
  }, [paused]);

  const primaryHref =
    slide.id === 'membership'
      ? '#membership'
      : slide.id === 'sanctuary'
      ? '#residences'
      : slide.id === 'logistics'
      ? '#accessories'
      : '#apparel';

  const isMembership = slide.layout === 'membership';

  return (
    <section id="top" className="relative w-full bg-[#1a0b10] overflow-hidden">
      {/* Full-Bleed End-to-End Editorial Hero */}
      <div className="relative w-full min-h-[70vh] sm:min-h-[74vh] lg:min-h-[80vh] max-h-[860px] flex items-end lg:items-center overflow-hidden">
        {isMembership ? (
          <>
            {/* Rich brushed burgundy architectural backdrop for the Lifestyle Reserve Card slide */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,_#7e2141_0%,_#4d1128_42%,_#240712_100%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(200,174,125,0.08)_0%,transparent_42%,rgba(200,174,125,0.06)_100%)]"
            />

            <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6 md:px-10 py-14 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div key={slide.id} className="lg:col-span-6 animate-caption">
                <p className="text-[10.5px] font-medium tracking-[0.24em] uppercase text-[#e8d9bb] mb-4">
                  {slide.eyebrow}
                </p>

                <h1 className="font-serif text-[clamp(2.8rem,5.6vw,5rem)] font-medium leading-[0.98] tracking-[-0.01em] text-[#fbf9f5] text-balance">
                  {slide.headline}
                </h1>

                <p className="mt-5 text-[13.5px] sm:text-[14.5px] font-light leading-[1.7] text-[#f5efe8]/92 max-w-[46ch]">
                  {slide.description}
                </p>

                <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-[520px] border-t border-b border-[#e8d9bb]/25 py-3.5 text-[10.5px] tracking-[0.1em] uppercase text-[#e8d9bb]">
                  <span>Member Tiers</span>
                  <span>Tourism &amp; Health</span>
                  <span>Gift Card</span>
                  <span>Savings</span>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={primaryHref}
                    className="px-6 py-3 bg-[#fbf9f5] hover:bg-[#efe9de] text-[#231117] text-[11px] font-medium tracking-[0.14em] uppercase transition-colors whitespace-nowrap"
                  >
                    {slide.ctaPrimary}
                  </a>
                  <button
                    type="button"
                    onClick={onOpenFilm}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#1a0b10]/45 hover:bg-[#4d1128] border border-[#fbf9f5]/45 hover:border-[#4d1128] text-[#fbf9f5] text-[11px] font-medium tracking-[0.12em] uppercase backdrop-blur-sm transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" strokeWidth={1.5} />
                    {slide.ctaSecondary}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[460px] animate-float-card">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-6 rounded-full bg-[#c8ae7d]/15 blur-3xl"
                  />
                  <AssetImage
                    src={slide.image}
                    alt="DÉBONNAIRE Quality of Lifestyle Reserve Membership Card"
                    fit="contain"
                    className="relative w-full h-auto rounded-2xl drop-shadow-[0_32px_58px_rgba(0,0,0,0.65)]"
                  />
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Edge-to-edge full background photograph */}
            <AssetImage
              key={`img-${slide.id}`}
              src={slide.image}
              alt={slide.headline}
              objectPosition={slide.objectPosition || 'center 18%'}
              className="absolute inset-0 w-full h-full animate-ken-in"
            />

            {/* Measured editorial contrast scrims for crisp ivory typography */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1a0b10]/82 via-[#1a0b10]/46 to-[#1a0b10]/12"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1a0b10]/78 via-[#1a0b10]/12 to-[#1a0b10]/25"
            />

            {/* Copy overlay aligned to inner container rhythm */}
            <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6 md:px-10 py-14 sm:py-16 lg:py-24">
              <div key={slide.id} className="max-w-[560px] animate-caption">
                <p className="text-[10.5px] font-medium tracking-[0.24em] uppercase text-[#e8d9bb] mb-4">
                  {slide.eyebrow}
                </p>

                <h1 className="font-serif text-[clamp(2.8rem,5.8vw,5.2rem)] font-medium leading-[0.98] tracking-[-0.01em] text-[#fbf9f5] text-balance drop-shadow-[0_2px_18px_rgba(0,0,0,0.28)]">
                  {slide.headline}
                </h1>

                <p className="mt-6 text-[13.5px] sm:text-[14.5px] font-light leading-[1.7] text-[#f5efe8]/92 max-w-[44ch]">
                  {slide.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={primaryHref}
                    className="px-6 py-3 bg-[#fbf9f5] hover:bg-[#efe9de] text-[#231117] text-[11px] font-medium tracking-[0.14em] uppercase transition-colors whitespace-nowrap"
                  >
                    {slide.ctaPrimary}
                  </a>
                  <button
                    type="button"
                    onClick={onOpenFilm}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#1a0b10]/45 hover:bg-[#4d1128] border border-[#fbf9f5]/45 hover:border-[#4d1128] text-[#fbf9f5] text-[11px] font-medium tracking-[0.12em] uppercase backdrop-blur-sm transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" strokeWidth={1.5} />
                    {slide.ctaSecondary}
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Slim Slide Controls Bar */}
      <div className="border-t border-[#ece5d9] bg-[#fbf9f5]">
        <div className="max-w-[1360px] mx-auto px-6 md:px-10 h-11 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {HERO_SLIDES.map((s, idx) => {
              const active = idx === activeSlide;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Slide 0${idx + 1}: ${s.headline}`}
                  className={`py-1.5 text-[10.5px] tracking-[0.14em] tabular-nums border-b-2 transition-colors cursor-pointer ${
                    active
                      ? 'border-[#4d1128] text-[#231117] font-medium'
                      : 'border-transparent text-[#756764] hover:text-[#231117]'
                  }`}
                >
                  0{idx + 1}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="text-[11px] font-normal text-[#756764] hover:text-[#231117] transition-colors cursor-pointer"
          >
            {paused ? 'Resume slides' : 'Pause slides'}
          </button>
        </div>
      </div>

      {/* Full-Width Deep Burgundy Trust Bar */}
      <div className="bg-[#4d1128] text-[#f6f2ea]">
        <div className="max-w-[1360px] mx-auto px-6 md:px-10 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-[11.5px] font-light tracking-[0.03em]">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#dac59b] shrink-0" strokeWidth={1.5} />
            <span>100% authentic · sourced from official houses</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Truck className="w-4 h-4 text-[#dac59b] shrink-0" strokeWidth={1.5} />
            <span>Delivery across East Africa</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Smartphone className="w-4 h-4 text-[#dac59b] shrink-0" strokeWidth={1.5} />
            <span>Mobile Money & card accepted</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Gift className="w-4 h-4 text-[#dac59b] shrink-0" strokeWidth={1.5} />
            <span>Complimentary gift wrapping</span>
          </div>
        </div>
      </div>
    </section>
  );
}
