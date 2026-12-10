import type { CSSProperties, ElementType, ReactNode } from 'react';
import { useInView } from '@/hooks';
import { cn } from '@/utils';

interface RevealProps {
  as?: ElementType;
  className?: string;
  /** Stagger delay in ms. */
  delay?: number;
  children: ReactNode;
}

/** Fades/slides its children in the first time they scroll into view. */
export const Reveal = ({ as: Tag = 'div', className, delay = 0, children }: RevealProps) => {
  const [ref, inView] = useInView<HTMLElement>();
  const style: CSSProperties | undefined = delay ? { transitionDelay: `${delay}ms` } : undefined;
  return (
    <Tag ref={ref} className={cn('reveal', inView && 'is-visible', className)} style={style}>
      {children}
    </Tag>
  );
};
