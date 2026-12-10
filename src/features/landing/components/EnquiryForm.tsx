import type { FormEvent } from 'react';
import { Button, WhatsAppIcon } from '@/components/ui';
import { cn } from '@/utils';
import { SERVICE_OPTIONS } from '../data/content';
import { useEnquiryForm } from '../hooks/useEnquiryForm';
import type { EnquiryValues } from '../types';

const inputCls =
  'w-full rounded-lg border border-[#d5dee7] bg-white p-3 text-[13px] outline-none focus:border-brand-blue focus:ring-[3px] focus:ring-brand-blue/15 aria-[invalid=true]:border-brand-red';
const labelCls = 'mb-1.5 block text-[11px] font-extrabold text-[#34465a]';

interface FieldProps {
  name: keyof EnquiryValues;
  label: string;
  error?: string;
  children: (a11y: { id: string; 'aria-invalid': boolean; 'aria-describedby'?: string }) => React.ReactNode;
}

const Field = ({ name, label, error, children }: FieldProps) => {
  const id = `enq-${name}`;
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label}
      </label>
      {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': error ? `${id}-err` : undefined })}
      {error && (
        <p id={`${id}-err`} className="mt-1 text-[11px] font-semibold text-brand-red-dark">
          {error}
        </p>
      )}
    </div>
  );
};

export const EnquiryForm = () => {
  const { values, errors, sentVia, onChange, send } = useEnquiryForm();

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    send('whatsapp');
  };

  return (
    <div className="rounded-xl border border-brand-line bg-white p-6 shadow-[0_8px_24px_#0B1B3A08] sm:p-7">
      <h3 className="mb-2.5 text-lg font-bold text-brand-navy">Request an engineering consultation</h3>
      <p className="mb-4 text-[11px] text-brand-muted">
        Fill in the form and send it to our team on WhatsApp or by email. Fields marked * are required.
      </p>
      <form noValidate onSubmit={onSubmit} className="grid gap-3.5" aria-label="Enquiry form">
        <div className="grid gap-3.5 sm:grid-cols-2">
          <Field name="name" label="Full name *" error={errors.name}>
            {(a) => <input {...a} name="name" autoComplete="name" value={values.name} onChange={onChange} placeholder="Your full name" className={inputCls} />}
          </Field>
          <Field name="company" label="Company / facility">
            {(a) => <input {...a} name="company" autoComplete="organization" value={values.company} onChange={onChange} placeholder="Company name" className={inputCls} />}
          </Field>
        </div>
        <div className="grid gap-3.5 sm:grid-cols-2">
          <Field name="email" label="Email address *" error={errors.email}>
            {(a) => <input {...a} name="email" type="email" autoComplete="email" value={values.email} onChange={onChange} placeholder="you@example.com" className={inputCls} />}
          </Field>
          <Field name="phone" label="Phone number">
            {(a) => <input {...a} name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={onChange} placeholder="+234 ..." className={inputCls} />}
          </Field>
        </div>
        <Field name="service" label="Service category *" error={errors.service}>
          {(a) => (
            <select {...a} name="service" value={values.service} onChange={onChange} className={inputCls}>
              <option value="">Select a service</option>
              {SERVICE_OPTIONS.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          )}
        </Field>
        <Field name="details" label="Project scope and site location *" error={errors.details}>
          {(a) => (
            <textarea {...a} name="details" rows={4} value={values.details} onChange={onChange} placeholder="Describe your requirements and where the work is located..." className={inputCls} />
          )}
        </Field>
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <Button type="submit" variant="whatsapp" className="sm:flex-1">
            <WhatsAppIcon className="size-[18px]" /> Send via WhatsApp
          </Button>
          <Button variant="outline" onClick={() => send('email')} className="sm:flex-1">
            Send by Email
          </Button>
        </div>
        <p
          role="status"
          className={cn('rounded-lg bg-brand-tint p-3 text-xs text-[#1F3F7A]', !sentVia && 'hidden')}
        >
          {sentVia === 'whatsapp' && 'WhatsApp has opened with your enquiry. Tap send to deliver it to our team.'}
          {sentVia === 'email' && 'Your email app has opened with your enquiry. Press send to deliver it to our team.'}
        </p>
      </form>
    </div>
  );
};
