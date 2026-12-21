import { ArrowUpRight } from 'lucide-react';
import { ASSETS } from '../data/brandFilmData';
import { AssetImage } from './AssetImage';

interface AfricanApparelSectionProps {
  onOpenSizingGuide: () => void;
  onEnquire: (subject: string) => void;
}

const HERITAGE_PIECES = [
  {
    id: 'af-ceremonial-pair',
    label: 'CEREMONIAL COUTURE',
    title: 'Black-Tie & Champagne Silk Gown',
    subtitle: 'Bespoke Wedding & Gala Pair',
    description:
      'Individually measured shawl-lapel tuxedo paired with a sculpted ivory silk gown honoring modern East African distinction.',
    image: ASSETS.couplePortrait,
    objectPosition: 'center 14%',
    note: 'Private fittings · Kampala, Kigali & Nairobi',
  },
  {
    id: 'af-kigali-tailoring',
    label: 'HERITAGE WEAVES',
    title: 'Ceremonial Kanzu, Agbada & Silk Ensembles',
    subtitle: 'Made-to-Order · Hand-Finished Trim',
    description:
      'Structured ceremonial robes and tailored two-piece sets woven from breathable cotton, fine linen, and hand-embroidered neckline trims.',
    image: ASSETS.residencePatio,
    objectPosition: 'center center',
    note: 'Custom embroidery & monogram options',
  },
  {
    id: 'af-private-atelier',
    label: 'ATELIER APPOINTMENTS',
    title: 'Private Family & Bridal Commissions',
    subtitle: 'Group Styling & Regional Delivery',
    description:
      'Dedicated wardrobe planning for introductions, weddings, and diplomatic hosting — including coordinated attire and doorstep garment handover.',
    image: ASSETS.residenceSalon,
    objectPosition: 'center center',
    note: 'Allow 2–4 weeks for bespoke finishing',
  },
];

export function AfricanApparelSection({
  onOpenSizingGuide,
  onEnquire,
}: AfricanApparelSectionProps) {
  return (
    <section
      id="african-apparel"
      className="bg-[#f4efe6] border-t border-b border-[#e5ddd0] py-16 md:py-22"
    >
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-7">
            <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#756764]">
              Department 04 · Heritage Couture
            </p>
            <h2 className="mt-1.5 font-serif text-[clamp(2.1rem,3.4vw,3rem)] font-medium leading-[1.06] text-[#4d1128]">
              African Apparel
            </h2>
            <p className="mt-3 text-[13px] font-light leading-relaxed text-[#4f4143] max-w-[60ch]">
              A dedicated house for bespoke African couture and ceremonial tailoring — celebrating
              hand-woven craft, cultural presence, and modern silhouettes tailored individually to
              you.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-4">
            <button
              type="button"
              onClick={onOpenSizingGuide}
              className="text-[11.5px] font-medium text-[#4f4143] underline underline-offset-4 hover:text-[#4d1128] cursor-pointer"
            >
              Tailoring measurements
            </button>
            <button
              type="button"
              onClick={() => onEnquire('African Apparel & Heritage Couture Commission')}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#4d1128] hover:bg-[#631834] text-[#fbf9f5] text-[10.5px] font-medium tracking-[0.14em] uppercase transition-colors cursor-pointer"
            >
              <span>Commission an Ensemble</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* Dedicated 3-Column Editorial Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {HERITAGE_PIECES.map((piece) => (
            <article key={piece.id} className="group flex flex-col h-full bg-[#fbf9f5] border border-[#e5ddd0]">
              <div className="aspect-[4/3.6] w-full bg-[#e8e1d5] overflow-hidden">
                <AssetImage
                  src={piece.image}
                  alt={piece.title}
                  objectPosition={piece.objectPosition}
                  loading="lazy"
                  className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <p className="text-[9.5px] font-medium tracking-[0.2em] uppercase text-[#756764]">
                  {piece.label}
                </p>
                <h3 className="mt-1.5 font-serif text-[22px] font-medium leading-snug text-[#231117] group-hover:text-[#4d1128] transition-colors">
                  {piece.title}
                </h3>
                <p className="mt-1 text-[11px] font-medium text-[#756764]">{piece.subtitle}</p>
                <p className="mt-3 text-[12.5px] font-light leading-relaxed text-[#4f4143]">
                  {piece.description}
                </p>

                <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t border-[#ece5d9]">
                  <span className="text-[10.5px] text-[#756764]">{piece.note}</span>
                  <button
                    type="button"
                    onClick={() => onEnquire(`African Apparel: ${piece.title}`)}
                    className="text-[11px] font-medium text-[#4d1128] underline underline-offset-4 hover:text-[#231117] whitespace-nowrap cursor-pointer"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
