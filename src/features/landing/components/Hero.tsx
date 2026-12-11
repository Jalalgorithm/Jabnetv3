import { ButtonLink } from '@/components/ui';
import { Reveal } from '@/components/shared';
import { COMPANY } from '@/lib/company';
import { IMAGES } from '../data/content';

const POINTS = [
  { title: 'Electrical', sub: 'Power, transformers & switchgear' },
  { title: 'Mechanical', sub: 'Installation & plant support' },
  { title: 'Generators', sub: 'Diesel generator sales & maintenance' },
];

export const Hero = () => (
  <section className="overflow-hidden bg-[linear-gradient(115deg,#f1f6fb_0%,#fff_64%)] py-12 sm:py-16 lg:py-20">
    <div className="mx-auto grid w-[min(1180px,92%)] items-center gap-12 min-[900px]:grid-cols-[1.02fr_.98fr]">
      <Reveal>
        <div className="eyebrow">Engineering • Installation • Maintenance</div>
        <h1 className="mt-3.5 mb-4 text-[clamp(34px,5.2vw,62px)] leading-[1.04] font-extrabold tracking-[-0.045em] text-brand-navy">
          Engineering solutions built on <span className="text-brand-blue">precision.</span>
        </h1>
        <p className="max-w-[610px] text-lg leading-snug font-bold sm:text-[19px]">{COMPANY.name}</p>
        <p className="max-w-[590px] text-[15px] text-brand-muted">
          Power engineering, transformer and switchgear installation, AMF panels, mechanical installation and diesel
          generator sales &amp; maintenance — from Sango Ota, Ogun State.
        </p>
        <div className="my-7 flex flex-wrap gap-3">
          <ButtonLink href="#contact">
            Discuss Your Project <span aria-hidden="true">→</span>
          </ButtonLink>
          <ButtonLink href="#services" variant="outline">
            Explore Our Services
          </ButtonLink>
        </div>
        <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3.5 border-t border-brand-line pt-5">
          {POINTS.map((p) => (
            <div key={p.title}>
              <b className="block text-sm text-brand-blue">{p.title}</b>
              <small className="text-[11px] text-brand-muted">{p.sub}</small>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className="relative" delay={70}>
        <span className="hero-arc" aria-hidden="true" />
        <div className="group relative z-[1] overflow-hidden rounded-2xl border-[6px] border-white shadow-[0_22px_55px_#0B1B3A30]">
          <img
            src={IMAGES.electrical}
            alt="Industrial electrical switchgear and power distribution panels"
            className="hero-photo h-[260px] w-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.03] sm:h-[350px] lg:h-[430px]"
            fetchPriority="high"
          />
          <div className="absolute bottom-4 left-4 z-[2] rounded-md border-l-4 border-brand-red bg-white px-4 py-3 text-xs font-extrabold shadow-[0_7px_24px_#0002]">
            ELECTRICAL ENGINEERING
            <small className="block font-semibold text-brand-muted">Transformers • Switchgear • AMF panels</small>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);
