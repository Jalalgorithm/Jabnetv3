import { Reveal } from '@/components/shared';
import { SectionHeading } from '@/components/ui';
import { CAPABILITIES } from '../data/content';

export const Capabilities = () => (
  <section id="capabilities" className="py-14 sm:py-20" aria-labelledby="capabilities-title">
    <div className="mx-auto w-[min(1180px,92%)]">
      <SectionHeading
        id="capabilities-title"
        eyebrow="Technical capabilities"
        title="Electrical and mechanical environments"
        description="Our two core service areas, from power distribution to plant equipment."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {CAPABILITIES.map((c, i) => (
          <Reveal
            as="article"
            key={c.title}
            delay={i * 70}
            className="group overflow-hidden rounded-2xl border border-brand-line bg-white shadow-[0_10px_28px_#0B1B3A10] transition-shadow hover:shadow-[0_20px_44px_-24px_rgba(11,27,58,.4)]"
          >
            <div className="overflow-hidden">
              <img
                src={c.image}
                alt={c.imageAlt}
                loading="lazy"
                className="h-[220px] w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.04] sm:h-[280px]"
              />
            </div>
            <div className="p-5 sm:p-6">
              <div className="eyebrow">{c.eyebrow}</div>
              <h3 className="mt-1 mb-2 text-[19px] font-bold text-brand-navy">{c.title}</h3>
              <p className="m-0 text-[13px] text-brand-muted">{c.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
