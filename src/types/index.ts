/** A navigation link pointing at an in-page section anchor. */
export interface NavItem {
  label: string;
  href: `#${string}`;
}

export type SocialPlatform = 'facebook' | 'instagram' | 'tiktok';

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  /** "#" = placeholder (link not yet available). */
  url: string;
}
