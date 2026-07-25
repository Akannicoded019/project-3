import { useState, type FormEvent } from 'react';
import { Mail, Phone, MessageCircle, Github, Linkedin, ArrowRight, Check, Loader2, AlertCircle } from 'lucide-react';
import { site } from '@/data/content';
import { supabase } from '@/lib/supabase';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/Section';
import { Reveal } from '@/components/Reveal';

type Status = 'idle' | 'submitting' | 'success' | 'error';

type FormState = { name: string; email: string; subject: string; message: string };
type FormErrors = Partial<Record<keyof FormState, string>>;

const EMPTY: FormState = { name: '', email: '', subject: '', message: '' };

const contactLinks = [
  { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { icon: Phone, label: 'Phone', value: site.phone, href: `tel:${site.phone}` },
  { icon: MessageCircle, label: 'WhatsApp', value: site.whatsapp, href: `https://wa.me/234${site.whatsapp.replace(/^0/, '')}` },
  { icon: Github, label: 'GitHub', value: 'Akannicoded019', href: site.github },
  { icon: Linkedin, label: 'LinkedIn', value: 'akanni-coded', href: site.linkedin },
];

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!values.email.trim()) errors.email = 'Please enter your email.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Enter a valid email address.';
  if (!values.message.trim()) errors.message = 'Please enter a message.';
  else if (values.message.trim().length < 10) errors.message = 'Message should be at least 10 characters.';
  return errors;
}

export function Contact() {
  const [values, setValues] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState<string>('');

  const update = (key: keyof FormState, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (touched[key]) {
      setErrors(validate({ ...values, [key]: value }));
    }
  };

  const blur = (key: keyof FormState) => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors(validate(values));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validation = validate(values);
    setErrors(validation);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(validation).length > 0) return;

    setStatus('submitting');
    setServerError('');

    try {
      const { error } = await supabase.from('contact_submissions').insert({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim() || null,
        message: values.message.trim(),
      });

      if (error) throw error;

      setStatus('success');
      setValues(EMPTY);
      setTouched({});
      setTimeout(() => setStatus('idle'), 6000);
    } catch (err) {
      setStatus('error');
      setServerError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again or email me directly.'
      );
    }
  };

  return (
    <Section id="contact" className="border-t border-line/60">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something polished together."
        description="Have a project in mind, a role to fill, or just want to say hello? I read every message and reply promptly."
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* Contact details */}
        <Reveal className="flex flex-col gap-3">
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-line bg-white/[0.02] p-4 transition-all duration-300 ease-smooth hover:border-white/15 hover:bg-white/[0.035]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-base-raised/60 text-accent transition-colors group-hover:border-accent/40">
                <link.icon size={18} strokeWidth={1.75} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-ink-muted">{link.label}</span>
                <span className="block truncate text-sm font-medium text-ink">{link.value}</span>
              </span>
              <ArrowRight size={15} className="shrink-0 text-ink-muted transition-all group-hover:translate-x-0.5 group-hover:text-ink" />
            </a>
          ))}
        </Reveal>

        {/* Form */}
        <Reveal delay={120}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="relative overflow-hidden rounded-3xl border border-line bg-base-surface/60 p-6 backdrop-blur-sm sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Name"
                name="name"
                value={values.name}
                error={touched.name ? errors.name : undefined}
                onChange={(v) => update('name', v)}
                onBlur={() => blur('name')}
                placeholder="Your name"
                disabled={status === 'submitting' || status === 'success'}
              />
              <Field
                label="Email"
                name="email"
                type="email"
                value={values.email}
                error={touched.email ? errors.email : undefined}
                onChange={(v) => update('email', v)}
                onBlur={() => blur('email')}
                placeholder="you@example.com"
                disabled={status === 'submitting' || status === 'success'}
              />
            </div>

            <div className="mt-5">
              <Field
                label="Subject"
                name="subject"
                value={values.subject}
                error={touched.subject ? errors.subject : undefined}
                onChange={(v) => update('subject', v)}
                onBlur={() => blur('subject')}
                placeholder="What's this about? (optional)"
                disabled={status === 'submitting' || status === 'success'}
              />
            </div>

            <div className="mt-5">
              <Field
                label="Message"
                name="message"
                textarea
                value={values.message}
                error={touched.message ? errors.message : undefined}
                onChange={(v) => update('message', v)}
                onBlur={() => blur('message')}
                placeholder="Tell me a little about your project or question…"
                disabled={status === 'submitting' || status === 'success'}
              />
            </div>

            {serverError && status === 'error' && (
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                <span>{serverError}</span>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="text-xs text-ink-muted">
                I typically reply within 24 hours.
              </p>
              <button
                type="submit"
                disabled={status === 'submitting' || status === 'success'}
                className="btn-primary group min-w-[160px]"
              >
                {status === 'submitting' && (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending…
                  </>
                )}
                {status === 'success' && (
                  <>
                    <Check size={16} />
                    Message sent
                  </>
                )}
                {(status === 'idle' || status === 'error') && (
                  <>
                    Send message
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </button>
            </div>

            {/* Success overlay */}
            {status === 'success' && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-base-surface/80 backdrop-blur-sm">
                <div className="animate-fade-in-up flex flex-col items-center gap-3 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
                    <Check size={26} strokeWidth={2.5} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-ink">Thanks — your message is on its way.</div>
                    <div className="mt-1 text-xs text-ink-secondary">I'll get back to you shortly.</div>
                  </div>
                </div>
              </div>
            )}
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

type FieldProps = {
  label: string;
  name: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  placeholder?: string;
  type?: string;
  textarea?: boolean;
  disabled?: boolean;
};

function Field({
  label,
  name,
  value,
  error,
  onChange,
  onBlur,
  placeholder,
  type = 'text',
  textarea = false,
  disabled = false,
}: FieldProps) {
  const baseClass = `input-field ${error ? 'border-red-500/50 focus:border-red-500/60 focus:ring-red-500/20' : ''}`;

  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-xs font-medium text-ink-secondary">
        {label}
      </label>
      {textarea ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          placeholder={placeholder}
          disabled={disabled}
          rows={5}
          className={`${baseClass} resize-none`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          placeholder={placeholder}
          disabled={disabled}
          className={baseClass}
        />
      )}
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  );
}
