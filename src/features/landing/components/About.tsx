import { Reveal } from '@/components/shared';
import { COMPANY } from '@/lib/company';
import { IMAGES } from '../data/content';

const PILLARS = [
  { title: 'Electrical precision', text: 'Power engineering, transformers, LV switchgear, distribution panels, MCCs and AMF panels.' },
  { title: 'Mechanical strength', text: 'Mechanical installation plus sales and maintenance of diesel generators.' },
];

export const About = () => (
  <section id="about" className="py-14 sm:py-20" aria-labelledby="about-title">
    <div className="mx-auto grid w-[min(1180px,92%)] items-center gap-10 min-[900px]:grid-cols-2 min-[900px]:gap-13">
      <Reveal>
        <img
          src={IMAGES.mechanical}
          alt="Industrial mechanical equipment, motors and process piping"
          loading="lazy"
          className="h-[260px] w-full rounded-2xl object-cover shadow-[0_16px_40px_#0B1B3A20] sm:h-[390px]"
        />
      </Reveal>
      <Reveal delay={70}>
        <div className="eyebrow">About the company</div>
        <h2 id="about-title" className="mt-2.5 mb-4 text-[clamp(27px,3vw,39px)] leading-tight font-extrabold text-brand-navy">
          Practical engineering. Dependable execution.
        </h2>
        <p className="text-sm text-brand-muted">
          <b className="text-brand-ink">{COMPANY.name}</b> delivers electrical and mechanical engineering services built on
          safety, technical precision and dependable field execution for industrial and commercial facilities.
        </p>
        <p className="text-sm text-brand-muted">
          From our base at {COMPANY.address.street}, {COMPANY.address.city}, we supply and install transformers, feeder
          pillars, low voltage switchgear and distribution panels, motor control centres, AMF panels and automatic
          changeovers. We also handle mechanical installation and diesel generator sales and maintenance.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {PILLARS.map((p) => (
            <div key={p.title} className="rounded-lg border border-l-4 border-brand-line border-l-brand-red bg-white p-4">
              <b className="block text-[13px] text-brand-blue">{p.title}</b>
              <span className="text-xs text-brand-muted">{p.text}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);
