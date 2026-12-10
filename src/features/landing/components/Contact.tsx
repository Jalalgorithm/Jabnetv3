import { Reveal } from '@/components/shared';
import { SectionHeading } from '@/components/ui';
import { COMPANY, FULL_ADDRESS, MAPS_URL } from '@/lib/company';
import { formatNgPhone, toInternationalNg } from '@/utils';
import { EnquiryForm } from './EnquiryForm';

const linkCls = 'font-semibold text-brand-blue hover:underline';

export const Contact = () => (
  <section id="contact" className="bg-brand-pale py-14 sm:py-20" aria-labelledby="contact-title">
    <div className="mx-auto w-[min(1180px,92%)]">
      <SectionHeading
        id="contact-title"
        eyebrow="Start a conversation"
        title="Tell us about your project"
        description="New project, generator servicing or a technical question — call, email or send an enquiry below."
      />
      <div className="grid items-start gap-6 min-[900px]:grid-cols-[.85fr_1.15fr]">
        <Reveal className="rounded-xl border border-brand-line bg-white p-6 shadow-[0_8px_24px_#0B1B3A08] sm:p-7">
          <h3 className="mb-2.5 text-lg font-bold text-brand-navy">{COMPANY.name}</h3>
          <dl className="m-0 divide-y divide-brand-line text-[13px]">
            <div className="py-4">
              <dt className="text-xs font-bold text-brand-blue">Office address</dt>
              <dd className="m-0 text-brand-muted">
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-brand-blue">
                  {FULL_ADDRESS}
                </a>
              </dd>
            </div>
            <div className="py-4">
              <dt className="text-xs font-bold text-brand-blue">Contact person</dt>
              <dd className="m-0 text-brand-muted">{COMPANY.contactPerson}</dd>
            </div>
            <div className="py-4">
              <dt className="text-xs font-bold text-brand-blue">Phone</dt>
              <dd className="m-0 flex flex-wrap gap-x-4 gap-y-1">
                {COMPANY.phones.map((p) => (
                  <a key={p} href={`tel:+${toInternationalNg(p)}`} className={linkCls}>
                    {formatNgPhone(p)}
                  </a>
                ))}
              </dd>
            </div>
            <div className="py-4">
              <dt className="text-xs font-bold text-brand-blue">Email</dt>
              <dd className="m-0 break-all">
                <a href={`mailto:${COMPANY.email}`} className={linkCls}>
                  {COMPANY.email}
                </a>
              </dd>
            </div>
            <div className="py-4">
              <dt className="text-xs font-bold text-brand-blue">Service areas</dt>
              <dd className="m-0 text-brand-muted">
                Electrical engineering • Mechanical engineering • Transformers &amp; switchgear • Diesel generators
              </dd>
            </div>
          </dl>
        </Reveal>
        <Reveal delay={70}>
          <EnquiryForm />
        </Reveal>
      </div>
    </div>
  </section>
);
