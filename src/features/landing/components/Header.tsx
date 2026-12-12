import { useEffect } from 'react';
import logo from '@/assets/brand/JNF_Logo_Header.svg';
import { ButtonLink, CloseIcon, MenuIcon } from '@/components/ui';
import { useMediaQuery, useScrollY } from '@/hooks';
import { COMPANY, FULL_ADDRESS, MAPS_URL } from '@/lib/company';
import { useUiStore } from '@/stores/uiStore';
import { cn, formatNgPhone, toInternationalNg } from '@/utils';
import { NAV_ITEMS } from '../data/content';
import { useActiveSection } from '../hooks/useActiveSection';

const SECTION_IDS = NAV_ITEMS.map((n) => n.href.slice(1));

export const Header = () => {
  const scrolled = useScrollY() > 8;
  const active = useActiveSection(SECTION_IDS);
  const isDesktop = useMediaQuery('(min-width: 900px)');
  const { isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useUiStore();

  // Close the mobile menu when resizing to desktop or pressing Escape.
  useEffect(() => {
    if (isDesktop) closeMobileMenu();
  }, [isDesktop, closeMobileMenu]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeMobileMenu();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [closeMobileMenu]);

  return (
    <>
      <div className="bg-brand-navy text-xs font-semibold text-white">
        <ul aria-label="Company contact information" className="mx-auto grid w-[min(1180px,92%)] grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 sm:flex sm:flex-wrap sm:gap-x-5 sm:gap-y-1 sm:py-2">
          <li>
            <a className="inline-block py-2 hover:underline sm:inline sm:py-0" href={`tel:+${toInternationalNg(COMPANY.phones[0])}`}>
              {formatNgPhone(COMPANY.phones[0])}
            </a>
          </li>
          <li className="text-right sm:text-left">
            <a className="inline-block py-2 [overflow-wrap:anywhere] hover:underline sm:inline sm:py-0" href={`mailto:${COMPANY.email}`}>
              {COMPANY.email}
            </a>
          </li>
          <li className="col-span-2 border-t border-white/15 text-right sm:ml-auto sm:border-0">
            <a className="inline-block py-2 hover:underline sm:inline sm:py-0" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
              {FULL_ADDRESS}
            </a>
          </li>
        </ul>
      </div>
      <header
        className={cn(
          'sticky top-0 z-20 border-b border-brand-line bg-white/95 backdrop-blur-md transition-shadow',
          scrolled && 'shadow-[0_10px_30px_-20px_rgba(11,27,58,.45)]',
        )}
      >
        <div className="mx-auto flex min-h-[84px] w-[min(1180px,92%)] items-center justify-between gap-3 min-[900px]:min-h-[92px] lg:gap-4">
          <a href="#home" className="shrink-0" aria-label={`${COMPANY.name} home`}>
            <img src={logo} alt={COMPANY.name} width={244} height={70} className="h-[62px] w-auto min-[900px]:h-[70px]" />
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-3 text-[13px] font-bold whitespace-nowrap text-[#34465a] min-[900px]:flex lg:gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'relative py-1.5 transition-colors hover:text-brand-blue',
                    "after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand-red after:transition-transform after:content-[''] hover:after:scale-x-100",
                    isActive && 'text-brand-blue after:scale-x-100',
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden sm:block">
              <ButtonLink href="#contact">Request a Consultation</ButtonLink>
            </span>
            <button
              type="button"
              onClick={toggleMobileMenu}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="grid size-11 place-items-center rounded-lg border border-brand-line bg-white text-brand-blue min-[900px]:hidden"
            >
              {isMobileMenuOpen ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <nav id="mobile-menu" aria-label="Mobile navigation" className="mx-auto grid w-[min(1180px,92%)] gap-1.5 pb-4 min-[900px]:hidden">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMobileMenu}
                className="rounded-md bg-brand-pale px-3 py-3 text-sm font-bold text-brand-ink hover:text-brand-blue"
              >
                {item.label}
              </a>
            ))}
            <span className="mt-1 grid sm:hidden">
              <ButtonLink href="#contact" onClick={closeMobileMenu}>Request a Consultation</ButtonLink>
            </span>
          </nav>
        )}
      </header>
    </>
  );
};
