import { Reveal } from '@/components/shared';
import { SectionHeading } from '@/components/ui';
import { SERVICES } from '../data/content';

export const Services = () => (
  <section id="services" className="border-y border-brand-line bg-brand-pale py-14 sm:py-20" aria-labelledby="services-title">
    <div className="mx-auto w-[min(1180px,92%)]">
      <SectionHeading
        id="services-title"
        eyebrow="What we do"
        title="Engineering services"
        description="Integrated electrical and mechanical services for industrial and commercial facilities."
      />
      <div className="grid gap-4.5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <Reveal
            as="article"
            key={s.title}
            delay={(i % 3) * 70}
            className="group relative flex flex-col overflow-hidden rounded-xl border border-brand-line bg-white p-6 shadow-[0_5px_18px_#0B1B3A08] transition hover:-translate-y-1 hover:shadow-[0_18px_40px_-22px_rgba(11,27,58,.35)]"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[linear-gradient(90deg,#E93338,#2957A4)] transition-transform duration-300 group-hover:scale-x-100"
            />
            <div
              aria-hidden="true"
              className="mb-4 grid size-11 place-items-center rounded-[10px] bg-brand-tint text-[22px] font-black text-brand-blue transition-colors group-hover:bg-brand-blue group-hover:text-white"
            >
              {s.icon}
            </div>
            <h3 className="mb-2 text-[17px] leading-snug font-bold text-brand-navy">{s.title}</h3>
            <p className="m-0 text-[13px] text-brand-muted">{s.description}</p>
            <ul className="mt-3 list-disc pl-[18px] text-xs text-[#536478]">
              {s.points.map((p) => (
                <li key={p} className="my-1">{p}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
