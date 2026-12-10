import { ArrowUpIcon, WhatsAppIcon } from '@/components/ui';
import { useScrollY } from '@/hooks';
import { COMPANY } from '@/lib/company';
import { cn } from '@/utils';
import { whatsappUrl } from '../services/enquiryService';

/** Floating WhatsApp chat button + back-to-top button. */
export const FloatingActions = () => {
  const showTop = useScrollY() > 700;
  return (
    <>
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={cn(
          'fixed right-[22px] bottom-[88px] z-30 grid size-10 place-items-center rounded-full border border-brand-line bg-white text-brand-blue shadow-[0_8px_20px_-12px_rgba(11,27,58,.4)] transition-all hover:bg-brand-blue hover:text-white sm:right-[29px]',
          showTop ? 'visible opacity-100' : 'invisible translate-y-2 opacity-0',
        )}
      >
        <ArrowUpIcon className="size-[18px]" />
      </button>
      <a
        href={whatsappUrl(`Hello ${COMPANY.name}, I would like to make an enquiry.`)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed right-4 bottom-4 z-30 grid size-[54px] place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_-12px_rgba(11,27,58,.55)] transition-transform hover:-translate-y-0.5 sm:right-[22px] sm:bottom-[22px]"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </>
  );
};
