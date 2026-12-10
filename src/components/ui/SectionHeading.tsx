import type { ReactNode } from 'react';
import { cn } from '@/utils';
import { Reveal } from '@/components/shared/Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  /** Light text for dark backgrounds. */
  inverted?: boolean;
  id?: string;
}

export const SectionHeading = ({ eyebrow, title, description, inverted = false, id }: SectionHeadingProps) => (
  <Reveal className="mx-auto mb-10 max-w-3xl text-center">
    <div className={cn('eyebrow', inverted && 'text-brand-red-soft!')}>{eyebrow}</div>
    <h2
      id={id}
      className={cn(
        'my-2.5 text-[clamp(28px,3.5vw,42px)] leading-tight font-extrabold tracking-tight',
        inverted ? 'text-white' : 'text-brand-navy',
      )}
    >
      {title}
    </h2>
    {description && (
      <p className={cn('m-0 text-[15px]', inverted ? 'text-[#c3cfdb]' : 'text-brand-muted')}>{description}</p>
    )}
  </Reveal>
);
