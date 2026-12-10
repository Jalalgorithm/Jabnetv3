import type { ComponentType, MouseEvent, SVGProps } from 'react';
import { FacebookIcon, InstagramIcon, TikTokIcon } from '@/components/ui';
import { SOCIAL_LINKS } from '@/lib/company';
import type { SocialPlatform } from '@/types';

const ICONS: Record<SocialPlatform, ComponentType<SVGProps<SVGSVGElement>>> = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  tiktok: TikTokIcon,
};

/** Placeholder links ("#") stay clickable but don't jump the page to the top. */
const preventDeadJump = (e: MouseEvent<HTMLAnchorElement>) => e.preventDefault();

export const SocialLinks = () => (
  <ul className="flex gap-2.5" aria-label="Social media">
    {SOCIAL_LINKS.map(({ platform, label, url }) => {
      const Icon = ICONS[platform];
      const isPlaceholder = url === '#';
      return (
        <li key={platform}>
          <a
            href={url}
            {...(isPlaceholder
              ? { onClick: preventDeadJump }
              : { target: '_blank', rel: 'noopener noreferrer' })}
            aria-label={isPlaceholder ? label : `${label} (opens in a new tab)`}
            title={label}
            className="grid size-10 place-items-center rounded-full border border-white/20 text-[#c7d1dc] transition-colors hover:border-brand-red hover:bg-brand-red hover:text-white"
          >
            <Icon className="size-[18px]" />
          </a>
        </li>
      );
    })}
  </ul>
);
