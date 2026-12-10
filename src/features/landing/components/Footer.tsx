import logoWhite from '@/assets/brand/JNF_Logo_Full_White.svg';
import { ButtonLink } from '@/components/ui';
import { COMPANY, FULL_ADDRESS } from '@/lib/company';
import { formatNgPhone, toInternationalNg } from '@/utils';
import { NAV_ITEMS } from '../data/content';
import { SocialLinks } from './SocialLinks';

export const Footer = () => (
  <footer className="bg-brand-navy-deep pt-10 pb-5 text-[#c7d1dc]">
    <div className="mx-auto w-[min(1180px,92%)]">
      <div className="grid gap-9 border-b border-white/15 pb-6 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <img src={logoWhite} alt={COMPANY.name} width={210} height={72} className="mb-4 h-[72px] w-auto" />
          <p className="text-xs text-[#aebdcb]">
            {COMPANY.tagline}. Power engineering, switchgear, transformers, mechanical installation and diesel generators
            for industrial and commercial facilities.
          </p>
          <h4 className="mt-5 mb-3 text-xs font-bold tracking-[0.12em] text-white uppercase">Follow us</h4>
          <SocialLinks />
        </div>
        <nav aria-label="Footer">
          <h4 className="mb-3 text-xs font-bold tracking-[0.12em] text-white uppercase">Explore</h4>
          <ul className="grid gap-2 text-xs">
            {NAV_ITEMS.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="text-[#aebdcb] hover:text-white">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-xs">
          <h4 className="mb-3 text-xs font-bold tracking-[0.12em] text-white uppercase">Contact</h4>
          <p className="text-[#aebdcb]">{FULL_ADDRESS}</p>
          <p className="grid gap-1">
            {COMPANY.phones.map((p) => (
              <a key={p} href={`tel:+${toInternationalNg(p)}`} className="text-[#aebdcb] hover:text-white">
                {formatNgPhone(p)}
              </a>
            ))}
            <a href={`mailto:${COMPANY.email}`} className="break-all text-[#aebdcb] hover:text-white">
              {COMPANY.email}
            </a>
          </p>
          <ButtonLink href="#contact" variant="accent" className="mt-2">
            Make an Enquiry
          </ButtonLink>
        </div>
      </div>
      <div className="flex flex-wrap justify-between gap-3 pt-4 text-[11px] text-[#8ea0b2]">
        <span>© {new Date().getFullYear()} {COMPANY.name}. All Rights Reserved.</span>
        <span>{COMPANY.tagline} • Sango Ota, Ogun State</span>
      </div>
    </div>
  </footer>
);
