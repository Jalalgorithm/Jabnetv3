import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils';

export type ButtonVariant = 'primary' | 'accent' | 'outline' | 'whatsapp';

const base =
  'inline-flex items-center justify-center gap-2 rounded-lg border px-5 py-3 text-[13px] font-extrabold transition duration-200 hover:-translate-y-px cursor-pointer disabled:cursor-not-allowed disabled:opacity-60';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-brand-blue border-brand-blue text-white hover:bg-brand-navy hover:border-brand-navy',
  accent: 'bg-brand-red border-brand-red text-white hover:bg-brand-red-dark hover:border-brand-red-dark',
  outline: 'bg-white border-[#cbd6e1] text-brand-blue hover:border-brand-blue',
  whatsapp: 'bg-[#25D366] border-[#25D366] text-[#053B1D] hover:bg-[#1EBE5A] hover:border-[#1EBE5A]',
};

export const buttonClasses = (variant: ButtonVariant = 'primary', className?: string): string =>
  cn(base, variants[variant], className);

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

/** Anchor styled as a button (in-page links, external links). */
export const ButtonLink = ({ variant, className, children, ...rest }: ButtonLinkProps) => (
  <a className={buttonClasses(variant, className)} {...rest}>
    {children}
  </a>
);

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

export const Button = ({ variant, className, children, type = 'button', ...rest }: ButtonProps) => (
  <button type={type} className={buttonClasses(variant, className)} {...rest}>
    {children}
  </button>
);
