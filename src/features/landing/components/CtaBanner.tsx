import { ButtonLink, WhatsAppIcon } from '@/components/ui';
import { COMPANY } from '@/lib/company';
import { whatsappUrl } from '../services/enquiryService';

export const CtaBanner = () => (
  <div className="cta-ring relative overflow-hidden bg-[linear-gradient(110deg,#2957A4,#1B3F80)] py-10 text-white">
    <div className="relative z-[1] mx-auto flex w-[min(1180px,92%)] flex-col items-start justify-between gap-6 md:flex-row md:items-center">
      <div>
        <h2 className="mb-1.5 text-2xl font-bold sm:text-[27px]">Have an engineering project in mind?</h2>
        <p className="m-0 text-[13px] text-[#d7e0e9]">
          Talk to {COMPANY.name} about electrical, mechanical installation, generator or maintenance requirements.
        </p>
      </div>
      <div className="flex flex-wrap gap-2.5">
        <ButtonLink href="#contact" variant="accent">
          Contact the Team →
        </ButtonLink>
        <ButtonLink
          variant="whatsapp"
          href={whatsappUrl(`Hello ${COMPANY.name}, I would like to discuss a project.`)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon className="size-[18px]" /> WhatsApp
        </ButtonLink>
      </div>
    </div>
  </div>
);
