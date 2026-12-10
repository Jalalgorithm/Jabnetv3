import { Reveal } from '@/components/shared';
import { SectionHeading } from '@/components/ui';
import { COMPANY } from '@/lib/company';
import { PROCESS_STEPS } from '../data/content';

export const Process = () => (
  <section className="py-14 sm:py-20" aria-labelledby="process-title">
    <div className="mx-auto w-[min(1180px,92%)]">
      <SectionHeading
        id="process-title"
        eyebrow="Client experience"
        title="From first enquiry to ongoing support"
        description={`How to begin a conversation with ${COMPANY.name}.`}
      />
      <ol className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {PROCESS_STEPS.map((s, i) => (
          <Reveal
            as="li"
            key={s.label}
            delay={(i % 3) * 70}
            className="rounded-[10px] border border-brand-line p-5 transition hover:border-brand-blue hover:shadow-[0_12px_28px_-20px_rgba(43,88,165,.6)]"
          >
            <b className="block text-xs tracking-[0.12em] text-brand-red-dark">{s.label}</b>
            <h3 className="my-2 text-[15px] font-bold text-brand-navy">{s.title}</h3>
            <p className="m-0 text-xs text-brand-muted">{s.description}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);
