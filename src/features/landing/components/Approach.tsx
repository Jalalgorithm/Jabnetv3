import { Reveal } from '@/components/shared';
import { SectionHeading } from '@/components/ui';
import { PRINCIPLES } from '../data/content';

export const Approach = () => (
  <section id="approach" className="bg-brand-navy py-14 text-white sm:py-20" aria-labelledby="approach-title">
    <div className="mx-auto w-[min(1180px,92%)]">
      <SectionHeading
        id="approach-title"
        inverted
        eyebrow="How we work"
        title="A considered approach to every project"
        description="Clear communication and careful attention to the work, for new and returning clients."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PRINCIPLES.map((p, i) => (
          <Reveal
            key={p.label}
            delay={(i % 3) * 70}
            className="rounded-xl border border-white/15 bg-white/[.03] p-6 transition-colors hover:border-brand-red-soft/40 hover:bg-white/5"
          >
            <div className="text-xs font-black tracking-widest text-brand-red-soft">{p.label}</div>
            <h3 className="mt-3 mb-2 text-base font-bold">{p.title}</h3>
            <p className="m-0 text-xs text-[#c3cfdb]">{p.description}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
